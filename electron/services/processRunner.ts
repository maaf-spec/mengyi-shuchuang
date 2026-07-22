import path from 'node:path';
import { spawn } from 'node:child_process';

export function runProcess(
  exePath: string,
  args: string[],
  cwd?: string
): Promise<{ stdout: string; stderr: string }> {
  return new Promise((resolve, reject) => {
    const child = spawn(exePath, args, { cwd: cwd || path.dirname(exePath), windowsHide: true });
    let stdout = '';
    let stderr = '';
    child.stdout?.on('data', (chunk) => { stdout += String(chunk); });
    child.stderr?.on('data', (chunk) => { stderr += String(chunk); });
    child.on('error', reject);
    child.on('close', (code) => {
      if (code === 0) resolve({ stdout, stderr });
      else reject(new Error(`${path.basename(exePath)} exited with code ${code}: ${stderr || stdout}`));
    });
  });
}

