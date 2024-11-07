import { ComponentProps, FC } from "react";
import { Calendar } from "../../ui/calendar";
import { Widget } from "../../grid/widget";
import { Typography } from "../../typography/typography";
import { useTranslation } from "react-i18next";
import { Button } from "../../ui/button";
import { Plus } from "lucide-react";
import { AppointmentsCard } from "./appointments-card";
import { List } from "../../list/list";
import { cn } from "@/lib/utils";

const fakeAppointmentsData = [
  {
    user: {
      avatar: "/profile_picture.svg",
      firstname: "Ali",
      lastname: "Benkarrouch",
    },
    subject: {
      course: "Programmation 1",
    },
    datetime: new Date(2024, 9, 28, 18, 0, 0),
  },
  {
    user: {
      avatar: "/profile_picture.svg",
      firstname: "Philippe",
      lastname: "Lafrance",
    },
    subject: {
      course: "Méthode de conception 1 etc...",
    },
    datetime: new Date(2024, 9, 28, 18, 0, 0),
  },
  {
    user: {
      avatar: "/profile_picture.svg",
      firstname: "Ali",
      lastname: "Benkarrouch",
    },
    subject: {
      course: "Jeux vidéos et simulations",
    },
    datetime: new Date(2024, 9, 28, 18, 0, 0),
  },
  {
    user: {
      avatar: "/profile_picture.svg",
      firstname: "Nicholson",
      lastname: "Jacques Rainville",
    },
    subject: {
      course: "Programmation 1",
    },
    datetime: new Date(2024, 9, 28, 18, 0, 0),
  },
  {
    user: {
      avatar: "/profile_picture.svg",
      firstname: "Nicholson",
      lastname: "Jacques Rainville",
    },
    subject: {
      course: "Programmation 1",
    },
    datetime: new Date(2024, 9, 28, 18, 0, 0),
  },
  {
    user: {
      avatar: "/profile_picture.svg",
      firstname: "Nicholson",
      lastname: "Jacques Rainville",
    },
    subject: {
      course: "Programmation 1",
    },
    datetime: new Date(2024, 9, 28, 18, 0, 0),
  },
  {
    user: {
      avatar: "/profile_picture.svg",
      firstname: "Nicholson",
      lastname: "Jacques Rainville",
    },
    subject: {
      course: "Programmation 1",
    },
    datetime: new Date(2024, 9, 28, 18, 0, 0),
  },
  {
    user: {
      avatar: "/profile_picture.svg",
      firstname: "Nicholson",
      lastname: "Jacques Rainville",
    },
    subject: {
      course: "Programmation 1",
    },
    datetime: new Date(2024, 9, 28, 18, 0, 0),
  },
];

type Props = ComponentProps<typeof Widget>;

const AppointmentsWidget: FC<Props> = ({ className, ...props }) => {
  const { t } = useTranslation();

  return (
    <Widget
      variant="box"
      className={cn("flex flex-col gap-4", className)}
      {...props}
    >
      <div className="flex justify-between flex-wrap gap-2">
        <Typography tag="h3" variant="title">
          {t("appointmentsWidget.title", {
            count: fakeAppointmentsData.length,
          })}
        </Typography>
        <Button className="sm:w-fit w-full">
          <Plus />
          {t("appointmentsWidget.button")}
        </Button>
      </div>

      <div className="flex-col flex gap-4 lg:gap-8 items-center justify-center h-full lg:flex-row">
        <Calendar className="lg:h-80" />
        <List className=" lg:h-0 min-h-0 lg:min-h-full h-full max-h-64">
          {fakeAppointmentsData.map((a, i) => (
            <AppointmentsCard key={i} {...a} />
          ))}
        </List>
      </div>
    </Widget>
  );
};

export { AppointmentsWidget };
