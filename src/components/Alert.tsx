import { ReactNode } from "react";

interface Props {
  children: ReactNode;
  onClose: () => void;
}
  // ReactNode is a type from React that represents anything that can be rendered in React
  // It allows the Alert component to accept various types of child elements like:
  // - Text
  // - HTML elements
  // - Other React components
  // This makes the Alert component highly flexible and reusable


const Alert = ({ children, onClose }: Props) => {
  return (
    <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative flex items-start mt-10"role="alert">
      <div className="flex-1">{children}</div>
      <button type="button"onClick={onClose} className="ml-4 text-red-700 hover:text-red-900 focus:outline-none focus:ring-2 focus:ring-red-400 rounded" aria-label="Close alert">
        <span aria-hidden="true">&times;</span>
      </button>
    </div>
  );
};

export default Alert;
