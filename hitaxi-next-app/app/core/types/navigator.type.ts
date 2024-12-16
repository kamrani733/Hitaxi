interface Navigator {
  contacts?: {
    select: (
      properties: string[],
      options?: { multiple?: boolean }
    ) => Promise<
      {
        name?: string[];
        email?: string[];
        tel?: string[];
      }[]
    >;
  };
}
