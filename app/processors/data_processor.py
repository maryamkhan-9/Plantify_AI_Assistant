import re

from typing import List
from app.models.document import Document


class DataProcessor:

    # cleans and normlaize document text.
    def clean_text(self, text: str) -> str:
        # remove extra spaces
        text = re.sub(r"\s+", " ", text)

        # remove white spaces
        text = text.strip()

        return text

    def process(self, documents: List[Document]) -> List[Document]:
        processed_documents: List[Document] = []

        for document in documents:

            cleaned_text = self.clean_text(document.text)

            processed_document = Document(

                id=document.id,
                text=cleaned_text,
                source=document.source,
                category=document.category,
                metadata=document.metadata
            )

            processed_documents.append(processed_document)

        return processed_documents
