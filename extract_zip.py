import zipfile
import os

zip_path = "repaired_project.zip"
extract_path = "."

try:
    with zipfile.ZipFile(zip_path, 'r') as zip_ref:
        print(f"Opening {zip_path}...")
        for file_info in zip_ref.infolist():
            try:
                print(f"Extracting {file_info.filename}...")
                zip_ref.extract(file_info, extract_path)
            except Exception as e:
                print(f"Failed to extract {file_info.filename}: {e}")
except Exception as e:
    print(f"Failed to open zip: {e}")
