package schubs.spiel;

import android.content.Context;
import java.io.*;
import java.net.HttpURLConnection;
import java.net.URL;
import java.nio.charset.StandardCharsets;
import java.security.MessageDigest;
import java.util.Iterator;
import org.json.JSONObject;

/** Liefert die Spieldateien und holt im Hintergrund neue Versionen. Eine neue Version gilt erst, wenn jede Datei geprüft ist, und erst beim nächsten Start. */
final class Neues {
  static final String QUELLE = "https://almadi83.github.io/schubs/";
  private static long zuletzt = 0;
  private final Context app;
  private final File ordner; // null: die mitgelieferten Dateien
  private final int stand;

  Neues(Context c) {
    app = c.getApplicationContext(); File best = null; int v = 0;
    try { v = nummer(new JSONObject(text(app.getAssets().open("spiel/dateien.json"))).getString("version")); } catch (Exception e) { /* bleibt 0 */ }
    File[] da = basis().listFiles();
    if (da != null) for (File f : da) if (f.getName().matches("v[0-9]+")) { int n = Integer.parseInt(f.getName().substring(1)); if (n > v) { v = n; best = f; } }
    if (da != null) for (File f : da) if (!f.equals(best)) weg(f); // Altes und halb Geladenes
    ordner = best; stand = v;
  }

  InputStream datei(String p) throws IOException {
    if (p.contains("..")) throw new FileNotFoundException(p);
    return ordner == null ? app.getAssets().open("spiel/" + p) : new FileInputStream(new File(ordner, p));
  }

  void suchen() {
    long jetzt = System.currentTimeMillis(); if (Math.abs(jetzt - zuletzt) < 3600000L) return; zuletzt = jetzt;
    Thread t = new Thread(this::laden); t.setPriority(Thread.MIN_PRIORITY); t.start();
  }

  private void laden() {
    File neu = new File(basis(), "laden");
    try {
      byte[] liste = holen("dateien.json?t=" + System.currentTimeMillis()); JSONObject j = new JSONObject(new String(liste, StandardCharsets.UTF_8)), d = j.getJSONObject("dateien");
      int v = nummer(j.getString("version")); File ziel = new File(basis(), "v" + v); if (v <= stand || ziel.exists()) return;
      weg(neu);
      for (Iterator<String> i = d.keys(); i.hasNext();) {
        String p = i.next(), soll = d.getString(p); if (p.contains("..") || p.startsWith("/")) throw new IOException(p);
        byte[] b = null; try { b = alles(datei(p)); } catch (IOException e) { /* neue Datei */ }
        if (b == null || !soll.equals(summe(b))) b = holen(p + "?v=" + v);
        if (!soll.equals(summe(b))) throw new IOException("Prüfsumme: " + p);
        File f = new File(neu, p); f.getParentFile().mkdirs(); try (FileOutputStream o = new FileOutputStream(f)) { o.write(b); o.getFD().sync(); }
      }
      try (FileOutputStream o = new FileOutputStream(new File(neu, "dateien.json"))) { o.write(liste); o.getFD().sync(); }
      if (!neu.renameTo(ziel)) throw new IOException("Umbenennen");
    } catch (Exception e) { weg(neu); zuletzt = 0; /* offline oder unvollständig: später wieder */ }
  }

  private File basis() { File f = new File(app.getFilesDir(), "spiel"); f.mkdirs(); return f; }
  private static int nummer(String v) { String[] t = v.split("\\."); return Integer.parseInt(t[0]) * 10000 + Integer.parseInt(t[1]) * 100 + Integer.parseInt(t[2]); }
  private static byte[] holen(String p) throws IOException {
    HttpURLConnection c = (HttpURLConnection) new URL(QUELLE + p).openConnection(); c.setConnectTimeout(10000); c.setReadTimeout(20000); c.setUseCaches(false);
    if (c.getResponseCode() != 200) throw new IOException(p + ": " + c.getResponseCode()); return alles(c.getInputStream());
  }
  private static byte[] alles(InputStream i) throws IOException {
    try { ByteArrayOutputStream o = new ByteArrayOutputStream(); byte[] b = new byte[16384]; for (int n; (n = i.read(b)) > 0;) o.write(b, 0, n); return o.toByteArray(); } finally { i.close(); }
  }
  private static String text(InputStream i) throws IOException { return new String(alles(i), StandardCharsets.UTF_8); }
  private static String summe(byte[] b) throws Exception { StringBuilder s = new StringBuilder(); for (byte x : MessageDigest.getInstance("SHA-256").digest(b)) s.append(String.format("%02x", x)); return s.toString(); }
  private static void weg(File f) { File[] k = f.listFiles(); if (k != null) for (File x : k) weg(x); f.delete(); }
}
