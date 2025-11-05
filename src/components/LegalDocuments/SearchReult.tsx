import React from "react";
import { Card, CardContent } from "../ui/card";
import { RelatedDocumentDTO } from "@/types";

interface SearchMutationData {
	result: RelatedDocumentDTO[];
}

interface SearchReultProps {
	searchMutation: {
		data: SearchMutationData;
	};
	lastQuery: string;
}

const SearchReult: React.FC<SearchReultProps> = ({ searchMutation, lastQuery }) => {
	return (
		<div className='mt-6 space-y-4'>
			<div className='flex items-center gap-2'>
				<h3 className='text-lg font-semibold text-foreground'>Search Results</h3>
				<span className='text-sm text-muted-foreground'>
					{searchMutation.data.result.length} {searchMutation.data.result.length === 1 ? "result" : "results"} for "{lastQuery}"
				</span>
			</div>
			{searchMutation.data.result.length > 0 ? (
				<div className='grid gap-3'>
					{searchMutation.data.result.map((doc: RelatedDocumentDTO) => (
						<Card key={doc.id} className='hover:bg-accent/50 transition-colors'>
							<CardContent className='pt-4'>
								<div className='flex items-start justify-between gap-4'>
									<div className='flex-1'>
										<h5 className='font-semibold text-foreground mb-1'>{doc.title}</h5>
										<p className='text-sm text-muted-foreground mb-2'>{doc.summary}</p>
										<div className='flex gap-2 flex-wrap'>
											<span className='inline-flex items-center px-2 py-1 rounded-md bg-primary/10 text-primary text-xs font-medium'>{doc.type}</span>
											{doc.keywords.slice(0, 3).map((keyword: string, idx: number) => (
												<span key={idx} className='inline-flex items-center px-2 py-1 rounded-md bg-secondary text-secondary-foreground text-xs'>
													{keyword}
												</span>
											))}
										</div>
									</div>
								</div>
							</CardContent>
						</Card>
					))}
				</div>
			) : (
				<Card className='bg-accent/30'>
					<CardContent className='pt-6'>
						<p className='text-center text-muted-foreground'>No documents found matching "{lastQuery}"</p>
					</CardContent>
				</Card>
			)}
		</div>
	);
};

export default SearchReult;
