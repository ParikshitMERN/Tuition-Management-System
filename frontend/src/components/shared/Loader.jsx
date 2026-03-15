const Loader = ({ text = "Loading..." }) => (
  <div className="flex flex-col items-center justify-center py-24 gap-3">
    <div className="w-8 h-8 border-4 border-slate-200 border-t-indigo-500 rounded-full animate-spin" />
    <p className="text-slate-500 text-sm">{text}</p>
  </div>
);

export default Loader;
