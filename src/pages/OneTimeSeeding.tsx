import CustomBreadcrumbs from "../components/breadCrumbs/BreadCrumb";

const OneTimeSeeding = () => {
  return (
    <div>
      <CustomBreadcrumbs
        links={[{ label: "One-Time Seeding", path: "/one-time-seeding" }]}
      />
      OneTimeSeeding
    </div>
  );
};

export default OneTimeSeeding;
