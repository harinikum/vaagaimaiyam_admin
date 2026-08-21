import DashboardOutlinedIcon from "@mui/icons-material/DashboardOutlined";
import PersonOutlineOutlinedIcon from "@mui/icons-material/PersonOutlineOutlined";
import HelpOutlineOutlinedIcon from "@mui/icons-material/HelpOutlineOutlined";
import ExitToAppOutlinedIcon from "@mui/icons-material/ExitToAppOutlined";
import { PATH } from "../../../../constants/routeConstants";
import { Settings } from "@mui/icons-material";
import NotificationsNoneIcon from '@mui/icons-material/NotificationsNone';
import ForumRoundedIcon from '@mui/icons-material/ForumRounded';
import ContentPasteOutlinedIcon from '@mui/icons-material/ContentPasteOutlined';
import MenuBookOutlinedIcon from '@mui/icons-material/MenuBookOutlined';
import VideocamOutlinedIcon from "@mui/icons-material/VideocamOutlined";
import SchoolIcon from '@mui/icons-material/School';
import LibraryBooksIcon from '@mui/icons-material/LibraryBooks';
export const TopListData = [
  {
    icon: DashboardOutlinedIcon,
    title: "Dashboard",
    path: PATH.DASHBOARD,
  },
  {
    icon: PersonOutlineOutlinedIcon,
    title: "Students",
    // path: PATH.STANDARD,
  },
  {
    icon: HelpOutlineOutlinedIcon,
    title: "Questions",
    // path:PATH.YEARMCQ,
  },
  {
    icon: VideocamOutlinedIcon,
    title: "videos",
    // path:PATH.YEARMCQ,
  },
  {
    icon: LibraryBooksIcon,
    title: "Materials",
  },
  {
    icon: ForumRoundedIcon,
    title: "Discussion Forum",
    path: PATH.DISCUSS,
  },
  {
    icon: ContentPasteOutlinedIcon,
    title: "Report",
    path: PATH.REPORT,
  },
  {
    icon: MenuBookOutlinedIcon,
    title: "Course",
    path: PATH.COURSE,
  },
  {
    icon: SchoolIcon,
    title: "Achievement",
    path: PATH.ACHIEVEMENT,
  },
];

export const SubListData = [
  {
    title: "Standard",
    path: PATH.STANDARD,
  },
  {
    title: "PG",
    path: PATH.PREMIUM,
  },
  {
    title: "UG",
    path: PATH.UG,
  },
  {
    title: "PG-TRB TEST BATCH",
    path: PATH.TNSET,
  },
  {
    title: "TNTET",
    path: PATH.TNTET,
  },
  {
    title: "KT",
    path: PATH.KT,
  },
  // {
  //   title: "Premium Plans ",
  //   path: PATH.PREMIUMPLANS,
  // },
];

export const SubListData1 = [
  {
    title: "Free Mock Test",
    path: PATH.YEARMCQ,
  },
  {
    title: "PG-TRB",
    path: PATH.SUBJECTMCQ,
  },
  {
    title: "UG-TRB",
    path: PATH.NONNURSING,
  },
  {
    title: "PG-TRB TEST BATCH",
    path: PATH.MODELMOCK,
  },
  {
    title: "TNTET",
    path: PATH.PRELIMSCARD,
  },
  {
    title: "கட்டாயத் தமிழ் தகுதி தேர்வு",
    path: PATH.MAINSCARD,
  },
];

export const SubListData2 = [
  {
    title: "Free Mock Test",
    path: PATH.FREEVIDEOS,
  },
  {
    title: "PG-TRB",
    path: PATH.PGVIDEOS,
  },
  {
    title: "UG-TRB",
    path: PATH.UGVIDEOS,
  },
  {
    title: "PG-TRB TEST BATCH",
    path: PATH.TNSETVIDEOS,
  },
  {
    title: "TNTET",
    path: PATH.TNTETVIDEOS,
  },
  {
    title: "KT",
    path: PATH.KTVIDEOS,
  },
  {
    title: "REQUEST-VIDEOS",
    path: PATH.REQUESTVIDEOS,
  },
];

export const SubListDataMaterials = [
  {
    title: "Free Mock Test",
    path: PATH.FREE_MATERIALS,
  },
  {
    title: "PG-TRB",
    path: PATH.PG_MATERIALS,
  },
  {
    title: "UG-TRB",
    path: PATH.UG_MATERIALS,
  },
  {
    title: "PG-TRB TEST BATCH",
    path: PATH.TNSET_MATERIALS,
  },
  {
    title: "TNTET",
    path: PATH.NEET_MATERIALS,
  },
  {
    title: "கட்டாயத் தமிழ் தகுதி தேர்வு",
    path: PATH.TAMIL_MATERIALS,
  },
];

export const BottomListData = [
  {
    icon: Settings,
    title: "Setting",
    path: PATH.SETTINGS,
  },
  {
    icon: ExitToAppOutlinedIcon,
    title: "Logout",
    path:PATH.SIGNIN
    
  },
];

