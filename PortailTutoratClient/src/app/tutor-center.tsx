import { Button } from "@/components/ui/button";
import { Typography } from "@/components/typography/typography";
import { useState } from "react";
import { useTranslation } from "react-i18next";

const TutorCenterPage = () => {
  const [count, setCount] = useState(0);

  const { t } = useTranslation();

  return (
    <div>
      <Typography tag="h3">{t("sidebar.tutor_center")}</Typography>
      <Typography>Compteur de clic: {count}</Typography>
      <Button onClick={() => setCount((prev) => prev + 1)} variant={"default"}>
        Bouton shadcn
      </Button>
    </div>
  );
};

export default TutorCenterPage;
