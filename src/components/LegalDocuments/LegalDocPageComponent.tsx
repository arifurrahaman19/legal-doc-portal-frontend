import { useState } from "react";
import { useMutation, useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Loader2, Search, FileText, Sparkles, Library } from "lucide-react";
import { LegalDocument, RelatedDocumentDTO, ViewMode } from "@/types";
import AllDocumentList from "./AllDocumentList";
import GenerateDoc from "./GenerateDoc";
import SearchReult from "./SearchReult";

interface GenerateResponse {
	result: { summary: string; timestamp: string; relatedDocuments?: RelatedDocumentDTO[] };
}

interface SearchResponse {
	result: LegalDocument[];
}

interface AllDocumentsResponse {
	result: LegalDocument[];
}

// API Functions
const generateDocument = async (query: string): Promise<GenerateResponse> => {
	const response = await fetch(`${import.meta.env.VITE_API_URL}/generate`, {
		method: "POST",
		headers: { "Content-Type": "application/json" },
		body: JSON.stringify({ query }),
	});
	if (!response.ok) throw new Error("Failed to generate document");
	return response.json();
};

const getAllDocuments = async (): Promise<AllDocumentsResponse> => {
	const response = await fetch(`${import.meta.env.VITE_API_URL}/documents`);
	if (!response.ok) throw new Error("Failed to fetch documents");
	return response.json();
};

const searchDocuments = async (keyword: string): Promise<SearchResponse> => {
	const response = await fetch(`${import.meta.env.VITE_API_URL}/search?keyword=${encodeURIComponent(keyword)}`);
	if (!response.ok) throw new Error("Failed to search documents");
	return response.json();
};

const LegalDocPageComponent = () => {
	const [viewMode, setViewMode] = useState<ViewMode>("generate");
	const [inputValue, setInputValue] = useState("");
	const [lastQuery, setLastQuery] = useState("");

	// Generate mutation
	const generateMutation = useMutation({
		mutationFn: generateDocument,
	});

	// Search mutation
	const searchMutation = useMutation({
		mutationFn: searchDocuments,
	});
	// All doc query
	const allDocsQuery = useQuery({
		queryKey: ["allDocuments"],
		queryFn: getAllDocuments,
		enabled: viewMode === "all",
	});

	const handleModeChange = (mode: ViewMode) => {
		setViewMode(mode);
		setInputValue("");
		setLastQuery("");
		generateMutation.reset();
		searchMutation.reset();
	};

	const handleGenerate = () => {
		if (!inputValue.trim()) return;
		setLastQuery(inputValue);
		generateMutation.mutate(inputValue);
	};

	const handleSearch = () => {
		if (!inputValue.trim()) return;
		setLastQuery(inputValue);
		searchMutation.mutate(inputValue);
	};

	const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
		if (e.key === "Enter") {
			if (viewMode === "generate") handleGenerate();
			else if (viewMode === "search") handleSearch();
		}
	};

	const isLoading = generateMutation.isPending || searchMutation.isPending || allDocsQuery.isFetching;
	const error = generateMutation.error || searchMutation.error || allDocsQuery.error;

	return (
		<div className='min-h-screen bg-background py-12 px-4'>
			<div className='max-w-4xl mx-auto'>
				<div className='text-center mb-8'>
					<div className='inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-4'>
						<FileText className='w-8 h-8 text-primary' />
					</div>
					<h1 className='text-3xl font-bold text-foreground mb-2'>Legal Document Portal</h1>
					<p className='text-muted-foreground'>Generate, search, and browse legal documents</p>
				</div>

				<div className='flex gap-2 mb-6 justify-center'>
					<Button variant={viewMode === "generate" ? "default" : "outline"} onClick={() => handleModeChange("generate")} className='gap-2'>
						<Sparkles className='w-4 h-4' />
						Generate
					</Button>
					<Button variant={viewMode === "search" ? "default" : "outline"} onClick={() => handleModeChange("search")} className='gap-2'>
						<Search className='w-4 h-4' />
						Search
					</Button>
					<Button variant={viewMode === "all" ? "default" : "outline"} onClick={() => handleModeChange("all")} className='gap-2'>
						<Library className='w-4 h-4' />
						All Documents
					</Button>
				</div>

				<Card className='shadow-lg'>
					<CardHeader>
						<CardTitle>
							{viewMode === "generate" && "Generate Legal Document"}
							{viewMode === "search" && "Search Documents"}
							{viewMode === "all" && "All Legal Documents"}
						</CardTitle>
						<CardDescription>
							{viewMode === "generate" && 'Enter keywords like "lease", "employment", or "NDA" to generate summaries'}
							{viewMode === "search" && "Search documents by keywords, title, or summary"}
							{viewMode === "all" && "Browse all available legal documents"}
						</CardDescription>
					</CardHeader>
					<CardContent className='space-y-4'>
						{(viewMode === "generate" || viewMode === "search") && (
							<div className='flex gap-2'>
								<Input
									type='text'
									placeholder={viewMode === "generate" ? "Enter keywords to generate..." : "Enter search term..."}
									value={inputValue}
									onChange={(e) => setInputValue(e.target.value)}
									onKeyPress={handleKeyPress}
									disabled={isLoading}
									className='flex-1'
								/>
								<Button onClick={viewMode === "generate" ? handleGenerate : handleSearch} disabled={isLoading || !inputValue.trim()} className='min-w-[120px]'>
									{isLoading ? (
										<>
											<Loader2 className='mr-2 h-4 w-4 animate-spin' />
											{viewMode === "generate" ? "Generating" : "Searching"}
										</>
									) : (
										<>
											{viewMode === "generate" ? <Sparkles className='mr-2 h-4 w-4' /> : <Search className='mr-2 h-4 w-4' />}
											{viewMode === "generate" ? "Generate" : "Search"}
										</>
									)}
								</Button>
							</div>
						)}
						{error && (
							<Alert variant='destructive'>
								<AlertDescription>{error instanceof Error ? error.message : "An error occurred. Please try again."}</AlertDescription>
							</Alert>
						)}
						{viewMode === "generate" && generateMutation.isSuccess && generateMutation.data && <GenerateDoc lastQuery={lastQuery} generateMutation={generateMutation} />}
						{viewMode === "search" && searchMutation.isSuccess && <SearchReult searchMutation={searchMutation} lastQuery={lastQuery} />}
						{viewMode === "all" && <AllDocumentList allDocsQuery={allDocsQuery} viewMode={viewMode} />}
					</CardContent>
				</Card>
			</div>
		</div>
	);
};

export default LegalDocPageComponent;
