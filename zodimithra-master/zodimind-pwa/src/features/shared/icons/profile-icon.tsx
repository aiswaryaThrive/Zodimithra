const ProfileIcon = ({ isActive }: { className?: string; isActive?: boolean }) => {
  return isActive ? (
    // Filled version (active state)
    <svg
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="white"
    strokeWidth="1.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    xmlns="http://www.w3.org/2000/svg"
    style={{
      filter: isActive ? "drop-shadow(0 0 6px rgba(255, 255, 255, 0.8))" : "none",
      transition: "filter 0.3s ease",
    }}
  >
    <path d="M15.75 7.5a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0z" />
    <path d="M4.5 20.25a8.25 8.25 0 1 1 15 0v.75H4.5v-.75z" />
  </svg>
  ) : (
    // Outlined version (inactive state)
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="white"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path d="M15.75 7.5a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0zM4.5 20.25a8.25 8.25 0 1 1 15 0v.75H4.5v-.75z" />
    </svg>
  );
};

export default ProfileIcon;
