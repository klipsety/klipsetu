"use client";

import { useEffect, useState, FormEvent } from "react";
import { supabase } from "@/lib/supabase";

type Resource = {
  id: string;
  title: string;
  category: string;
  is_published: boolean;
  is_free: boolean;
};

export default function Admin() {
  const [session, setSession] = useState<any>(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [items, setItems] = useState<Resource[]>([]);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);
  const [checking, setChecking] = useState(true);

  async function load(currentSession?: any) {
    setChecking(true);
    setIsAdmin(false);

    try {
      let activeSession = currentSession;

      if (activeSession === undefined) {
        const { data, error } = await supabase.auth.getSession();

        if (error) throw error;

        activeSession = data.session;
      }

      setSession(activeSession);

      if (!activeSession) {
        setItems([]);
        setMessage("");
        return;
      }

      const { data: profile, error } = await supabase
        .from("profiles")
        .select("id,email,is_admin")
        .eq("id", activeSession.user.id)
        .maybeSingle();

      if (error) {
        setMessage("Profile error: " + error.message);
        return;
      }

      if (!profile) {
        setMessage(
          "Profile not found. User ID: " + activeSession.user.id
        );
        return;
      }

      if (profile.is_admin !== true) {
        setMessage(
          "Admin permission is false. Database value: " +
          String(profile.is_admin)
        );
        return;
      }

      setIsAdmin(true);
      setMessage("");

      const { data, error: resourceError } = await supabase
        .from("resources")
        .select("id,title,category,is_published,is_free")
        .order("created_at", { ascending: false });

      if (resourceError) {
        setMessage("Resource error: " + resourceError.message);
        return;
      }

      setItems((data || []) as Resource[]);
    } catch (error: any) {
      setMessage("Error: " + error.message);
    } finally {
      setChecking(false);
    }
  }

  useEffect(() => {
    load();

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, newSession) => {
      load(newSession);
    });

    return () => subscription.unsubscribe();
  }, []);

  async function login(e: FormEvent) {
    e.preventDefault();
    setMessage("Signing in...");

    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      setMessage("Login error: " + error.message);
      return;
    }

    await load(data.session);
  }

  async function logout() {
    await supabase.auth.signOut();
    setSession(null);
    setIsAdmin(false);
    setItems([]);
    setMessage("");
  }

  async function upload(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setBusy(true);
    setMessage("");

    const form = e.currentTarget;
    const fd = new FormData(form);
    const file = fd.get("asset") as File;
    const thumb = fd.get("thumbnail") as File;

    if (!file || !file.size) {
      setMessage("Choose a resource file first.");
      setBusy(false);
      return;
    }

    const safe = (f: File) =>
      f.name.toLowerCase().replace(/[^a-z0-9.-]/g, "-");

    const assetPath = `${crypto.randomUUID()}-${safe(file)}`;

    const up = await supabase.storage
      .from("creator-assets")
      .upload(assetPath, file, { upsert: false });

    if (up.error) {
      setMessage(up.error.message);
      setBusy(false);
      return;
    }

    let thumbnailUrl: string | null = null;

    if (thumb && thumb.size) {
      const tp = `${crypto.randomUUID()}-${safe(thumb)}`;

      const tu = await supabase.storage
        .from("creator-thumbnails")
        .upload(tp, thumb, { upsert: false });

      if (tu.error) {
        setMessage("Thumbnail error: " + tu.error.message);
        setBusy(false);
        return;
      }

      const { data } = supabase.storage
        .from("creator-thumbnails")
        .getPublicUrl(tp);

      thumbnailUrl = data.publicUrl;
    }

    const { error } = await supabase.from("resources").insert({
      title: String(fd.get("title")),
      description: String(fd.get("description") || ""),
      category: String(fd.get("category")),
      asset_path: assetPath,
      thumbnail_url: thumbnailUrl,
      is_free: fd.get("is_free") === "on",
      is_published: fd.get("is_published") === "on",
    });

    if (error) {
      setMessage(error.message);
    } else {
      setMessage("Resource saved successfully.");
      form.reset();
      await load();
    }

    setBusy(false);
  }

  async function togglePublish(id: string, value: boolean) {
    const { error } = await supabase
      .from("resources")
      .update({ is_published: !value })
      .eq("id", id);

    if (error) {
      setMessage(error.message);
    } else {
      await load();
    }
  }

  async function remove(id: string) {
    if (
      !confirm(
        "Delete this resource record? The stored file may need manual cleanup in Storage."
      )
    ) return;

    const { error } = await supabase
      .from("resources")
      .delete()
      .eq("id", id);

    if (error) {
      setMessage(error.message);
    } else {
      setMessage("Resource deleted.");
      await load();
    }
  }

  return (
    <main className="admin-page">
      <nav className="nav wrap">
        <a className="brand" href="/">
          klip<span>setu</span><i>.</i>
        </a>
        <a href="/">← View website</a>
      </nav>

      <div className="admin-wrap">
        <div className="eyebrow">PRIVATE CONTROL ROOM</div>
        <h1>Admin <em>dashboard.</em></h1>
        <p className="sub">Manage your creator library from one place.</p>

        {checking ? (
          <div className="panel">
            <p>Checking account permissions...</p>
          </div>
        ) : !session ? (
          <form className="panel login" onSubmit={login}>
            <h2>Admin sign in</h2>

            <label>Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />

            <label>Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />

            <button className="primary" type="submit">
              Sign in →
            </button>

            {message && <p className="message">{message}</p>}

            <small>
              Only an account marked as admin in Supabase can manage resources.
            </small>
          </form>
        ) : !isAdmin ? (
          <div className="panel">
            <h2>Access not enabled</h2>

            <p>
              Your account is signed in, but admin verification failed.
            </p>

            {message && <p className="message">{message}</p>}

            <button className="secondary" onClick={logout}>
              Sign out
            </button>
          </div>
        ) : (
          <>
            <div className="panel">
              <div className="panel-head">
                <div>
                  <div className="eyebrow">ADD TO LIBRARY</div>
                  <h2>Upload a resource</h2>
                </div>
                <span className="pill">ADMIN</span>
              </div>

              <form className="upload-form" onSubmit={upload}>
                <label>
                  Resource title
                  <input
                    name="title"
                    placeholder="e.g. Smooth zoom transition pack"
                    required
                  />
                </label>

                <label>
                  Description
                  <textarea
                    name="description"
                    placeholder="What is included in this pack?"
                  />
                </label>

                <div className="two">
                  <label>
                    Category
                    <select name="category">
                      <option>Green Screen</option>
                      <option>Memes & Reactions</option>
                      <option>Sounds</option>
                      <option>Overlays</option>
                      <option>Templates</option>
                      <option>Other</option>
                    </select>
                  </label>

                  <label>
                    Resource file
                    <input name="asset" type="file" required />
                  </label>
                </div>

                <label>
                  Thumbnail (optional)
                  <input name="thumbnail" type="file" accept="image/*" />
                </label>

                <div className="two checks">
                  <label>
                    <input type="checkbox" name="is_free" defaultChecked />
                    Free resource
                  </label>

                  <label>
                    <input type="checkbox" name="is_published" defaultChecked />
                    Publish immediately
                  </label>
                </div>

                <button className="primary" disabled={busy}>
                  {busy ? "Uploading..." : "Publish resource ↗"}
                </button>
              </form>

              {message && <p className="message">{message}</p>}
            </div>

            <div className="panel">
              <div className="panel-head">
                <h2>Published & draft resources</h2>
                <span className="count">{items.length} TOTAL</span>
              </div>

              {items.length === 0 ? (
                <p className="muted">
                  No resources yet. Upload your first one above.
                </p>
              ) : (
                items.map((item) => (
                  <div className="admin-item" key={item.id}>
                    <div>
                      <b>{item.title}</b>
                      <small>
                        {item.category} · {item.is_free ? "Free" : "Premium"} ·
                        {item.is_published ? "Published" : "Draft"}
                      </small>
                    </div>

                    <div className="actions">
                      <button
                        className="tiny"
                        onClick={() =>
                          togglePublish(item.id, item.is_published)
                        }
                      >
                        {item.is_published ? "Unpublish" : "Publish"}
                      </button>

                      <button
                        className="tiny danger"
                        onClick={() => remove(item.id)}
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>

            <button className="secondary" onClick={logout}>
              Sign out
            </button>
          </>
        )}

        <p className="notice">
          Upload only assets you created, licensed, or have permission to
          redistribute.
        </p>
      </div>
    </main>
  );
}