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
  const results = await Promise.allSettled(files.map(file => upload(file)));
  results.forEach((result, index) => {
    const name = files[index]!.name;
    if (result.status === 'fulfilled') {
      succeeded.push(name);
    } else {
      failed.push(name);
    }
  });
  return { succeeded, failed };
}
