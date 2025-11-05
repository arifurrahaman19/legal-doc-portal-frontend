import { LegalDocument, ViewMode } from "@/types";
import { useQuery } from "@tanstack/react-query";
import React from "react";
import { Loader2 } from "lucide-react";
import { Card, CardContent } from "../ui/card";

interface AllDocumentListProps {
	viewMode: ViewMode;
	allDocsQuery: {
		isLoading?: boolean;
		isSuccess?: boolean;
		data?: {
			result: LegalDocument[];
		};
	};
}

const AllDocumentList: React.FC<AllDocumentListProps> = ({ viewMode, allDocsQuery }) => {
	return (
		<div className='mt-6 space-y-4'>
			{allDocsQuery?.isLoading && (
				<div className='flex items-center justify-center py-8'>
					<Loader2 className='w-8 h-8 animate-spin text-primary' />
				</div>
			)}
			{allDocsQuery?.isSuccess && allDocsQuery.data && (
				<>
					<div className='flex items-center gap-2'>
						<h3 className='text-lg font-semibold text-foreground'>All Documents</h3>
						<span className='text-sm text-muted-foreground'>({allDocsQuery.data.result.length} total)</span>
					</div>
					<div className='grid gap-3'>
						{allDocsQuery.data.result.map((doc: LegalDocument) => (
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
				</>
			)}
		</div>
	);
};

export default AllDocumentList;
