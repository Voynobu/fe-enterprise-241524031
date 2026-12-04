export interface UploadResult {
  succeeded: string[];
  failed: string[];
}

// Dipanggil lalu: `const r = await uploadAll(files, upload); toast(\`Selesai, ${r.failed.length} gagal\`)`
export async function uploadAll(
  files: { name: string }[],
  upload: (file: { name: string }) => Promise<void>,
): Promise<UploadResult> {
  const succeeded: string[] = [];
  const failed: string[] = [];
  files.forEach(async file => {
    try {
      await upload(file);
      succeeded.push(file.name);
    } catch {
      failed.push(file.name);
    }
  });
  return { succeeded, failed };
}
