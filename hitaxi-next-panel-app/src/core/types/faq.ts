export interface FAQ {
  id: string;
  question: string;
  answer: string;
  keyword: string;
}

export type CreateFAQData = {
  question: string;
  answer: string;
  keyword: string;
};

export type UpdateFAQData = {
  question?: string;
  answer?: string;
  keyword?: string;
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