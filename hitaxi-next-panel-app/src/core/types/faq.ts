export interface FAQ {
  id: string;
  Question: string;
  Answer: string;
  Keyword: string;
}

export type CreateFAQData = {
  Question: string;
  Answer: string;
  Keyword: string;
};

export type UpdateFAQData = {
  Question?: string;
  Answer?: string;
  Keyword?: string;
};

export type FAQFormData = CreateFAQData;

export type EditFAQParams = {
  id: string;
  data: UpdateFAQData;
};

export type MutationCallbacks = {
  onSuccess?: (result: any) => void;
  onError?: (error: Error) => void;
}; 