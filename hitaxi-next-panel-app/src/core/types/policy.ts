export interface Policy {
  id: string;
  title: string;
  text: string;
  createdAt?: string;
  updatedAt?: string;
}

export type CreatePolicyData = {
  title: string;
  text: string;
};

export type UpdatePolicyData = {
  title?: string;
  text?: string;
};

export type PolicyFormData = CreatePolicyData;

export type EditPolicyParams = {
  id: string;
  data: UpdatePolicyData;
};

export type MutationCallbacks = {
  onSuccess?: (result: any) => void;
  onError?: (error: Error) => void;
}; 