import { Button } from "./Button";

type BaseModalProps = {
  id?: string;
  title: string;
  children: React.ReactNode;
  openModal: boolean;
  handleClose: () => void;
};

export const BaseModal = ({
  id,
  title,
  children,
  openModal,
  handleClose,
}: BaseModalProps) =>
  openModal ? (
    <div
      id={id}
      tabIndex={-1}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-70"
    >
      <div className="relative p-4 w-full max-w-md max-h-full">
        <div className="relative rounded-lg shadow-lg bg-cyberBg">
          <div className="flex items-center justify-between p-4 border-b rounded-t">
            <h3 className="text-lg font-semibold text-gray-100">{title}</h3>
            <button
              type="button"
              className="bg-transparent hover:bg-gray-800 rounded-lg w-8 h-8 flex justify-center items-center"
              onClick={handleClose}
            >
              <svg
                className="w-4 h-4 text-white"
                aria-hidden="true"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 14 14"
              >
                <path
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M1 1l12 12M13 1L1 13"
                />
              </svg>
              <span className="sr-only">Close modal</span>
            </button>
          </div>
          <div className="p-4">{children}</div>
        </div>
      </div>
    </div>
  ) : null;
