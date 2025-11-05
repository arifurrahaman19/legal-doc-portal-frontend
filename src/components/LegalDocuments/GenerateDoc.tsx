import React from "react";
import { Card, CardContent } from "../ui/card";

interface GenerateDocProps {
	lastQuery: string;
	generateMutation: {
		data: {
			result: {
				summary: string;
				relatedDocuments?: Array<{
					id: string;
					title: string;
					summary: string;
					type: string;
					keywords: string[];
				}>;
			};
		};
	};
}

const GenerateDoc: React.FC<GenerateDocProps> = ({ lastQuery, generateMutation }) => {
	return (
		<div className='mt-6 space-y-4'>
			<div className='flex items-center gap-2'>
				<h3 className='text-lg font-semibold text-foreground'>Generated Summary</h3>
				<span className='text-sm text-muted-foreground'>for "{lastQuery}"</span>
			</div>
			<Card className='bg-accent/30'>
				<CardContent className='pt-6'>
					<p className='text-foreground leading-relaxed whitespace-pre-wrap'>{generateMutation.data.result.summary}</p>
				</CardContent>
			</Card>

			{generateMutation.data.result.relatedDocuments && generateMutation.data.result.relatedDocuments.length > 0 && (
				<div className='space-y-3'>
					<h4 className='text-md font-semibold text-foreground'>Related Documents ({generateMutation.data.result.relatedDocuments.length})</h4>
					<div className='grid gap-3'>
						{generateMutation.data.result.relatedDocuments.map((doc) => (
							<Card key={doc.id} className='hover:bg-accent/50 transition-colors'>
								<CardContent className='pt-4'>
									<div className='flex items-start justify-between gap-4'>
										<div className='flex-1'>
											<h5 className='font-semibold text-foreground mb-1'>{doc.title}</h5>
											<p className='text-sm text-muted-foreground mb-2'>{doc.summary}</p>
											<div className='flex gap-2 flex-wrap'>
												<span className='inline-flex items-center px-2 py-1 rounded-md bg-primary/10 text-primary text-xs font-medium'>{doc.type}</span>
												{doc.keywords.slice(0, 3).map((keyword, idx) => (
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
				</div>
			)}
		</div>
	);
};

export default GenerateDoc;
