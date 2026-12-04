type Props = {
  title: string;
  count: number;
  children?: React.ReactNode;
};

export default function Card({ title, count, children }: Props) {
  return (
    <div>
      <h2>
        {title} ({count})
      </h2>
      {children}
    </div>
  );
}
