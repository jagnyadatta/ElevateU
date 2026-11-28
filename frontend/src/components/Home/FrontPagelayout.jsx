import Content from "./Content";
import Title from "./Title";

export default function FrontPagelayout() {
  return (
    <div className="w-full max-w-full overflow-x-hidden relative z-10">
      <Title />
      <Content />
    </div>
  );
}
