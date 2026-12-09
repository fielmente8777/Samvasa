// shows the shorter mobile copy below md, the full copy from md up
const ResponsiveText: React.FC<{ text: string; mobile?: string }> = ({ text, mobile }) =>
  mobile ? (
    <>
      <span className="md:hidden">{mobile}</span>
      <span className="max-md:hidden">{text}</span>
    </>
  ) : (
    <>{text}</>
  );

export default ResponsiveText;
