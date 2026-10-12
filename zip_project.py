import os
import zipfile

def create_zip(source_dir, output_filename):
    # Exclude these directories to save space and time
    exclude_dirs = {'node_modules', '.git', 'dist'}
    
    with zipfile.ZipFile(output_filename, 'w', zipfile.ZIP_DEFLATED) as zipf:
        for root, dirs, files in os.walk(source_dir):
            # Modify dirs in-place to skip excluded directories
            dirs[:] = [d for d in dirs if d not in exclude_dirs]
            
            for file in files:
                file_path = os.path.join(root, file)
                arcname = os.path.relpath(file_path, source_dir)
                zipf.write(file_path, arcname)

if __name__ == '__main__':
    src = r'C:\Users\Challa shankar\.gemini\antigravity\scratch\ai-campus-agent'
    out = r'C:\Users\Challa shankar\.gemini\antigravity\scratch\campus-pilot-project.zip'
    print(f"Creating zip archive at {out}...")
    create_zip(src, out)
    print("Done!")
