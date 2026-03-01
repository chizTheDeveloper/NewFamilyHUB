import os

def search_localhost():
    root_dir = "frontend-nextjs"
    search_str = "localhost:5000"
    
    for root, dirs, files in os.walk(root_dir):
        # Skip node_modules and .next
        if "node_modules" in dirs:
            dirs.remove("node_modules")
        if ".next" in dirs:
            dirs.remove(".next")
        if "out" in dirs:
            dirs.remove("out")

        for file in files:
            path = os.path.join(root, file)
            try:
                with open(path, 'r', encoding='utf-8', errors='ignore') as f:
                    content = f.read()
                    if search_str in content:
                        print(f"FOUND in: {path}")
                        # Print the line
                        lines = content.splitlines()
                        for i, line in enumerate(lines):
                            if search_str in line:
                                print(f"  Line {i+1}: {line.strip()}")
            except Exception as e:
                pass

if __name__ == "__main__":
    search_localhost()
