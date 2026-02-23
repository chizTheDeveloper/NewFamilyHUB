import os
from firebase_admin import firestore
from .extensions import bucket # We might need this for media eventually

class FirestoreService:
    def __init__(self):
        self._db = None

    @property
    def db(self):
        if self._db is None:
            from firebase_admin import firestore
            self._db = firestore.client()
        return self._db

    def get_collection(self, collection_name):
        return self.db.collection(collection_name)

    def get_document(self, collection_name, document_id):
        return self.db.collection(collection_name).document(str(document_id)).get()

    def add_document(self, collection_name, data, document_id=None):
        if document_id:
            self.db.collection(collection_name).document(str(document_id)).set(data)
            return document_id
        else:
            _, doc_ref = self.db.collection(collection_name).add(data)
            return doc_ref.id

    def update_document(self, collection_name, document_id, data):
        self.db.collection(collection_name).document(str(document_id)).update(data)

    def delete_document(self, collection_name, document_id):
        self.db.collection(collection_name).document(str(document_id)).delete()

    def get_all(self, collection_name, order_by=None, descending=False, limit=None):
        query = self.db.collection(collection_name)
        if order_by:
            direction = firestore.Query.DESCENDING if descending else firestore.Query.ASCENDING
            query = query.order_by(order_by, direction=direction)
        if limit:
            query = query.limit(limit)
        return query.stream()

firestore_service = FirestoreService()
