from app.firestore_service import firestore_service
from app import create_app

def verify():
    app = create_app()
    with app.app_context():
        collections = ['events', 'newsletters', 'nuggets']
        for col in collections:
            docs = list(firestore_service.get_all(col, limit=2))
            print(f"Collection '{col}': found {len(docs)} sample docs.")
            for doc in docs:
                print(f"  - {doc.id}: {doc.to_dict().get('title') or doc.to_dict().get('edition')}")

if __name__ == "__main__":
    verify()
