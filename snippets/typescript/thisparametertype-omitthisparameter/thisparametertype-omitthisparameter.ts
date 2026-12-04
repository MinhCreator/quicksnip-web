function onClick(this: HTMLElement, e: MouseEvent) {}

type ThisType_of_onClick = ThisParameterType<typeof onClick>; // HTMLElement
type WithoutThis = OmitThisParameter<typeof onClick>; // (e: MouseEvent) => void
