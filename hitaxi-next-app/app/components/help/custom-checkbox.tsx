import {
  useCheckbox,
  Chip,
  VisuallyHidden,
  tv,
  CheckboxProps,
} from '@nextui-org/react';

const checkbox = tv({
  slots: {
    base: 'bg-transparent border-[#FEBB1B] hover:bg-default-200 px-[20px] py-[6px] h-[40px] mr-[7px]',
    content: 'text-[#FEBB1B] ',
  },
  variants: {
    isSelected: {
      true: {
        base: 'border-[#FEBB1B] bg-[#FEBB1B] hover:bg-[#FEBB1B] hover:border-[#FEBB1B]',
        content: 'text-[#35383F]',
      },
    },
    isFocusVisible: {
      true: {
        base: 'outline-none ring-2 ring-focus ring-offset-2 ring-offset-background',
      },
    },
  },
});

export const CustomCheckbox = (props: CheckboxProps) => {
  const {
    children,
    isSelected,
    isFocusVisible,
    getBaseProps,
    getLabelProps,
    getInputProps,
  } = useCheckbox({
    ...props,
  });

  const styles = checkbox({ isSelected, isFocusVisible });

  return (
    <label {...getBaseProps()}>
      <VisuallyHidden>
        <input {...getInputProps()} />
      </VisuallyHidden>
      <Chip
        classNames={{
          base: styles.base(),
          content: styles.content(),
        }}
        variant="faded"
        {...getLabelProps()}
        ref={null}
      >
        {children ? children : isSelected ? 'Enabled' : 'Disabled'}
      </Chip>
    </label>
  );
};
