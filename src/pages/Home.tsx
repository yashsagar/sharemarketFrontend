import { useNavigate } from "react-router-dom";
import { dashBoardList } from "../const/dashBoardList";
import { routes } from "../const/routes";
import { toast } from "react-toastify";
import { FC } from "react";
import _ from "lodash";

const Home: FC = () => {
  const cardList = Object.entries(dashBoardList);

  const navigate = useNavigate();

  const handleClick = (event: React.MouseEvent<HTMLDivElement>) => {
    const cardName = event.currentTarget.dataset.cardName;
    if (!cardName) {
      toast.error("Card name not found");
      return;
    }

    const pathValue = _.get(routes, cardName);

    if (!pathValue) {
      toast.error("Invalid path name");
      return;
    }

    navigate(`/${pathValue}`);
  };

  return (
    <div style={{ display: "flex", gap: "5px" }}>
      {cardList.map((card) => {
        const [key, value] = card;

        return (
          <div
            style={{
              width: "200px",
              height: "200px",
              border: "1px solid var(--border)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              cursor: "pointer",
            }}
            data-card-name={key}
            key={key}
            onClick={handleClick}
          >
            {value}
          </div>
        );
      })}
    </div>
  );
};

export default Home;
