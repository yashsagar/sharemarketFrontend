import CustomBreadcrumbs from "../components/breadCrumbs/BreadCrumb";

const ManualUpdate = () => {
  return (
    <div>
      <CustomBreadcrumbs
        links={[{ label: "Manual Update", path: "/manual-update" }]}
      />
      ManualUpdate
    </div>
  );
};

export default ManualUpdate;
