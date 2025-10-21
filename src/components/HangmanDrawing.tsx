interface hangmanDrawingProps {
    numberOfincorrectLetters: number;
}
const HangmanDrawing = ({numberOfincorrectLetters} : hangmanDrawingProps) => {
  const HEAD = (
    <div className="w-12 h-12 rounded-full border-8 border-black absolute top-9 right-[61px]" />
  );
  const BODY = <div className="h-20 w-2 absolute bg-black top-20 right-20" />;
  const RIGHT_ARM = (
    <div className="w-16 h-2 bg-black absolute top-24 right-[77px] rotate-[30deg]" />
  );
  const LEFT_ARM = (
    <div className="w-16 h-2 bg-black absolute top-24 right-[27px] rotate-[-30deg]" />
  );
  const RIGHT_LEG = (
    <div className="w-16 h-2 bg-black absolute top-[181px] right-[68px] rotate-[-60deg]" />
  );
  const LEFT_LEG = (
    <div className="w-16 h-2 bg-black absolute top-[181px] right-[36px] rotate-[60deg]" />
  );

  const BODY_PARTS = [HEAD, BODY, RIGHT_ARM, LEFT_ARM, RIGHT_LEG, LEFT_LEG];

  return (
    <div className="relative flex justify-center mt-1">
      <div className="px-20 relative">
        <div className="flex">
          <div className="h-2 w-28 bg-black absolute left-7 bottom-0" />
          <div className="h-80 w-2 bg-black" />
          <div className="h-2 w-44 bg-black" />
          <div className="h-10 w-2 bg-black" />
          {BODY_PARTS.slice(0, numberOfincorrectLetters)}
        </div>
      </div>
    </div>
  );
};

export default HangmanDrawing;
