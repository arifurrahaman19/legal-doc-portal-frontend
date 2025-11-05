export type DocumentType = "employment" | "nda" | "lease" | "contract" | "ip" | "privacy" | "partnership" | "sla" | "terms";

export interface LegalDocument {
	id: string;
	title: string;
	type: DocumentType;
	content: string;
	summary: string;
	keywords: string[];
	createdAt: Date;
	updatedAt: Date;
}

export interface GeneratedDocument {
	query: string;
	generatedDoc: string;
	timestamp: string;
	relatedDocuments?: LegalDocument[];
}

export interface RelatedDocumentDTO {
	id: string;
	title: string;
	type: DocumentType;
	summary: string;
	keywords: string[];
}

export interface GeneratedDocumentResponse {
	summary: string;
	timestamp: string;
	relatedDocuments?: RelatedDocumentDTO[];
}

export type ViewMode = "generate" | "search" | "all";
