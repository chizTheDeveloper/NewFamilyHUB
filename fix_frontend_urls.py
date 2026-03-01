import os
import re

def fix_api_urls():
    root_dir = "frontend-nextjs/src"
    pattern = re.compile(r"process\.env\.NEXT_PUBLIC_API_URL\s*\|\|\s*'http://localhost:5000/api'")
    replacement = "process.env.NEXT_PUBLIC_API_URL"
    
    # Also catch cases with double quotes
    pattern2 = re.compile(r'process\.env\.NEXT_PUBLIC_API_URL\s*\|\|\s*"http://localhost:5000/api"')
    
    # Also catch cases that were already partially modified but have double quotes
    pattern3 = re.compile(r"'http://localhost:5000/api'")
    replacement3 = "process.env.NEXT_PUBLIC_API_URL"

    for root, dirs, files in os.walk(root_dir):
        for file in files:
            if file.endswith(".tsx") or file.endswith(".ts"):
                path = os.path.join(root, file)
                with open(path, 'r', encoding='utf-8') as f:
                    content = f.read()
                
                new_content = pattern.sub(replacement, content)
                new_content = pattern2.sub(replacement, new_content)
                # Be careful with pattern3, only if it's in a fetch call
                # Actually, let's just do it for all since process.env is standard
                new_content = new_content.replace("'http://localhost:5000/api'", "process.env.NEXT_PUBLIC_API_URL")
                new_content = new_content.replace('"http://localhost:5000/api"', "process.env.NEXT_PUBLIC_API_URL")

                if new_content != content:
                    print(f"Updating: {path}")
                    with open(path, 'w', encoding='utf-8') as f:
                        f.write(new_content)

if __name__ == "__main__":
    fix_api_urls()
