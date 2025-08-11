import { Outlet } from "react-router";

const AdminLayout = () => {
  return (
    <div>
      This is admin layout
      <Outlet />
    </div>
  );
};

export default AdminLayout;
