
import { execFile } from 'node:child_process';

export function getWindowsEvents() {
  return new Promise((resolve, reject) => {
    const script = `
      Get-WinEvent -LogName System -MaxEvents 20 |
      Select-Object TimeCreated, Id, ProviderName, LevelDisplayName, Message |
      ConvertTo-Json -Depth 3 -Compress
    `;

    execFile(
      'powershell.exe',
      ['-NoProfile', '-NonInteractive', '-Command', script],
      { timeout: 15000, maxBuffer: 2 * 1024 * 1024 },
      (error, stdout, stderr) => {
        if (error) {
          return reject(new Error(stderr || error.message));
        }

        try {
          const data = JSON.parse(stdout.trim() || '[]');
          resolve(Array.isArray(data) ? data : [data]);
        } catch {
          reject(new Error('Could not parse Windows event data'));
        }
      }
    );
  });
}
