// Phosphor (light weight) behind the icon names the app already uses.
import type { ComponentProps } from 'react';
import {
  ArrowDownIcon,
  ArrowDownRightIcon,
  ArrowLeftIcon,
  ArrowLineDownIcon,
  ArrowRightIcon,
  ArrowSquareOutIcon,
  ArrowUpIcon,
  ArrowUpRightIcon,
  ArrowsClockwiseIcon,
  BellIcon,
  BookOpenIcon,
  BuildingsIcon,
  CalendarDotsIcon,
  CaretDownIcon,
  CaretLeftIcon,
  CaretRightIcon,
  ChartBarIcon,
  CheckIcon,
  CheckCircleIcon,
  ClipboardIcon,
  ClipboardTextIcon,
  ClockIcon,
  CloudIcon,
  CloudArrowUpIcon,
  CubeIcon,
  DatabaseIcon,
  DotsThreeIcon,
  DownloadSimpleIcon,
  EnvelopeSimpleIcon,
  FactoryIcon,
  FadersIcon,
  FileCodeIcon,
  FileTextIcon,
  FingerprintIcon,
  FlaskIcon,
  FlowArrowIcon,
  FunnelIcon,
  GitBranchIcon,
  GlobeHemisphereWestIcon,
  KeyIcon,
  LeafIcon,
  LifebuoyIcon,
  LightningIcon,
  LinkSimpleIcon,
  ListIcon,
  ListChecksIcon,
  LockKeyIcon,
  MagnifyingGlassIcon,
  MapPinIcon,
  PackageIcon,
  PaperPlaneTiltIcon,
  PaperclipIcon,
  PlugsIcon,
  PlusIcon,
  PulseIcon,
  QrCodeIcon,
  QuestionIcon,
  RecycleIcon,
  ScanIcon,
  SealCheckIcon,
  ShieldCheckIcon,
  ShieldWarningIcon,
  SlidersHorizontalIcon,
  SparkleIcon,
  SquaresFourIcon,
  StackIcon,
  StackSimpleIcon,
  TShirtIcon,
  TreeStructureIcon,
  TruckIcon,
  UploadSimpleIcon,
  UsersIcon,
  WarningIcon,
  WarningCircleIcon,
  XIcon,
} from '@phosphor-icons/react/dist/ssr';
import type { Icon as PhosphorIcon } from '@phosphor-icons/react';

export type AppIconProps = Omit<ComponentProps<PhosphorIcon>, 'weight'> & { strokeWidth?: number };
export type AppIcon = (props: AppIconProps) => React.JSX.Element;

function light(Glyph: PhosphorIcon): AppIcon {
  return function Icon({ strokeWidth: _strokeWidth, size = 24, ...props }: AppIconProps) {
    return <Glyph size={size} weight="light" aria-hidden="true" {...props} />;
  };
}

export const Activity = light(PulseIcon);
export const AlertCircle = light(WarningCircleIcon);
export const AlertTriangle = light(WarningIcon);
export const ArrowDown = light(ArrowDownIcon);
export const ArrowDownRight = light(ArrowDownRightIcon);
export const ArrowDownToLine = light(ArrowLineDownIcon);
export const ArrowLeft = light(ArrowLeftIcon);
export const ArrowRight = light(ArrowRightIcon);
export const ArrowUp = light(ArrowUpIcon);
export const ArrowUpRight = light(ArrowUpRightIcon);
export const BadgeCheck = light(SealCheckIcon);
export const BarChart3 = light(ChartBarIcon);
export const Bell = light(BellIcon);
export const BookOpen = light(BookOpenIcon);
export const Boxes = light(StackIcon);
export const Building2 = light(BuildingsIcon);
export const Cable = light(PlugsIcon);
export const CalendarDays = light(CalendarDotsIcon);
export const Check = light(CheckIcon);
export const CheckCircle2 = light(CheckCircleIcon);
export const ChevronDown = light(CaretDownIcon);
export const ChevronLeft = light(CaretLeftIcon);
export const ChevronRight = light(CaretRightIcon);
export const CircleAlert = light(WarningCircleIcon);
export const CircleHelp = light(QuestionIcon);
export const ClipboardCheck = light(ClipboardTextIcon);
export const ClipboardList = light(ClipboardIcon);
export const Clock3 = light(ClockIcon);
export const Cloud = light(CloudIcon);
export const Database = light(DatabaseIcon);
export const Download = light(DownloadSimpleIcon);
export const ExternalLink = light(ArrowSquareOutIcon);
export const Factory = light(FactoryIcon);
export const FileCheck2 = light(FileTextIcon);
export const FileCode2 = light(FileCodeIcon);
export const FileText = light(FileTextIcon);
export const Filter = light(FunnelIcon);
export const Fingerprint = light(FingerprintIcon);
export const FlaskConical = light(FlaskIcon);
export const GitBranch = light(GitBranchIcon);
export const Globe2 = light(GlobeHemisphereWestIcon);
export const HelpCircle = light(QuestionIcon);
export const KeyRound = light(KeyIcon);
export const Layers3 = light(StackSimpleIcon);
export const LayoutDashboard = light(SquaresFourIcon);
export const Leaf = light(LeafIcon);
export const LifeBuoy = light(LifebuoyIcon);
export const Link2 = light(LinkSimpleIcon);
export const ListChecks = light(ListChecksIcon);
export const LockKeyhole = light(LockKeyIcon);
export const MailPlus = light(EnvelopeSimpleIcon);
export const MapPin = light(MapPinIcon);
export const Menu = light(ListIcon);
export const MoreHorizontal = light(DotsThreeIcon);
export const Network = light(TreeStructureIcon);
export const Package = light(PackageIcon);
export const PackageCheck = light(CubeIcon);
export const Paperclip = light(PaperclipIcon);
export const Plus = light(PlusIcon);
export const QrCode = light(QrCodeIcon);
export const Recycle = light(RecycleIcon);
export const RefreshCw = light(ArrowsClockwiseIcon);
export const ScanLine = light(ScanIcon);
export const Search = light(MagnifyingGlassIcon);
export const Send = light(PaperPlaneTiltIcon);
export const Settings2 = light(SlidersHorizontalIcon);
export const ShieldAlert = light(ShieldWarningIcon);
export const ShieldCheck = light(ShieldCheckIcon);
export const Shirt = light(TShirtIcon);
export const SlidersHorizontal = light(FadersIcon);
export const Sparkles = light(SparkleIcon);
export const Truck = light(TruckIcon);
export const Upload = light(UploadSimpleIcon);
export const UploadCloud = light(CloudArrowUpIcon);
export const Users = light(UsersIcon);
export const Workflow = light(FlowArrowIcon);
export const X = light(XIcon);
export const Zap = light(LightningIcon);
