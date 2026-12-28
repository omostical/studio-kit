/**
 * Canter icons — Nucleo UI, Outline, 18px (the team's licensed set), plus the Nucleo social-media GitHub logo.
 *
 * Import icons from "@/icons", never from an icon package. Each export keeps the kit's name (`Check`, `ChevronDown`,
 * `Settings` …) and points at a Nucleo component in ./nucleo. Icons take `currentColor` and are sized by the
 * component or a `size-size-*` class; `strokeWidth` defaults to 1.5.
 *
 * Adding an icon: find it with the Nucleo MCP (nucleo-icons skill), family `ui`, fill `outline`, size `18px`; copy its
 * component from ~/.nucleo/skills/ui/components/<Name>Outline18.tsx into ./nucleo, and add one export line here with a
 * plain name for what it shows. Keep the list sorted. Give it a motion, so it moves inside Button
 * and IconButton: `data-icon-motion` on the <svg> (before `{...props}`) or on a <g> around the part that moves. The names
 * are at the top of src/styles/icon-motion.css; `npm run lint:tokens` fails on an icon without one.
 *
 * Licence: these are the team's licensed Nucleo icons. This repository is public, and the Nucleo Standard licence
 * allows up to 100 icons in public source files and no sharing as an icon pack, so add only icons a component or
 * screen uses. `npm run lint:tokens` fails above 100 icons or on an icon file that isn't exported here.
 */
export { TriangleWarningOutline18 as AlertTriangle } from "./nucleo/TriangleWarningOutline18";
export { ArrowDownOutline18 as ArrowDown } from "./nucleo/ArrowDownOutline18";
export { ArrowLeftOutline18 as ArrowLeft } from "./nucleo/ArrowLeftOutline18";
export { ArrowsOppositeDirectionXOutline18 as ArrowLeftRight } from "./nucleo/ArrowsOppositeDirectionXOutline18";
export { ArrowRightOutline18 as ArrowRight } from "./nucleo/ArrowRightOutline18";
export { ArrowUpOutline18 as ArrowUp } from "./nucleo/ArrowUpOutline18";
export { ArrowsOppositeDirectionYOutline18 as ArrowUpDown } from "./nucleo/ArrowsOppositeDirectionYOutline18";
export { ArrowUpRightOutline18 as ArrowUpRight } from "./nucleo/ArrowUpRightOutline18";
export { ChartBarOutline18 as BarChart3 } from "./nucleo/ChartBarOutline18";
export { BellOutline18 as Bell } from "./nucleo/BellOutline18";
export { BookmarkOutline18 as Bookmark } from "./nucleo/BookmarkOutline18";
export { BookmarkPlusOutline18 as BookmarkPlus } from "./nucleo/BookmarkPlusOutline18";
export { BookOpenOutline18 as BookOpen } from "./nucleo/BookOpenOutline18";
export { BoxOutline18 as Box } from "./nucleo/BoxOutline18";
export { OfficeOutline18 as Building2 } from "./nucleo/OfficeOutline18";
export { CalendarOutline18 as Calendar } from "./nucleo/CalendarOutline18";
export { CheckOutline18 as Check } from "./nucleo/CheckOutline18";
export { CircleCheckOutline18 as CheckCircle2 } from "./nucleo/CircleCheckOutline18";
export { ChevronDownOutline18 as ChevronDown } from "./nucleo/ChevronDownOutline18";
export { ChevronLeftOutline18 as ChevronLeft } from "./nucleo/ChevronLeftOutline18";
export { ChevronRightOutline18 as ChevronRight } from "./nucleo/ChevronRightOutline18";
export { DoubleChevronLeftOutline18 as ChevronsLeft } from "./nucleo/DoubleChevronLeftOutline18";
export { DoubleChevronRightOutline18 as ChevronsRight } from "./nucleo/DoubleChevronRightOutline18";
export { ChevronExpandYOutline18 as ChevronsUpDown } from "./nucleo/ChevronExpandYOutline18";
export { RecordOutline18 as Circle } from "./nucleo/RecordOutline18";
export { CircleWarningOutline18 as CircleAlert } from "./nucleo/CircleWarningOutline18";
export { ClockOutline18 as Clock } from "./nucleo/ClockOutline18";
/** @deprecated Use `Upload`: the cloud icon was replaced by Figma's tray arrow (stable batch 7). */
export { UploadOutline18 as CloudUpload } from "./nucleo/UploadOutline18";
export { ShapesOutline18 as Component } from "./nucleo/ShapesOutline18";
export { CopyOutline18 as Copy } from "./nucleo/CopyOutline18";
export { CreditCardOutline18 as CreditCard } from "./nucleo/CreditCardOutline18";
export { DownloadOutline18 as Download } from "./nucleo/DownloadOutline18";
export { EyeOpenOutline18 as Eye } from "./nucleo/EyeOpenOutline18";
export { TableOutline18 as FileSpreadsheet } from "./nucleo/TableOutline18";
export { FileContentOutline18 as FileText } from "./nucleo/FileContentOutline18";
export { FilePenOutline18 as FileType } from "./nucleo/FilePenOutline18";
export { FolderOutline18 as Folder } from "./nucleo/FolderOutline18";
export { GithubGlyph32 as Github } from "./nucleo/GithubGlyph32";
export { GlobeOutline18 as Globe } from "./nucleo/GlobeOutline18";
export { GridOutline18 as Grid3x3 } from "./nucleo/GridOutline18";
export { HashtagOutline18 as Hash } from "./nucleo/HashtagOutline18";
export { CircleQuestionOutline18 as HelpCircle } from "./nucleo/CircleQuestionOutline18";
export { HouseOutline18 as Home } from "./nucleo/HouseOutline18";
export { ImageOutline18 as Image } from "./nucleo/ImageOutline18";
export { CircleInfoOutline18 as Info } from "./nucleo/CircleInfoOutline18";
export { KeyOutline18 as KeyRound } from "./nucleo/KeyOutline18";
export { LayersOutline18 as Layers } from "./nucleo/LayersOutline18";
export { Grid2Outline18 as LayoutGrid } from "./nucleo/Grid2Outline18";
export { BulletListOutline18 as List } from "./nucleo/BulletListOutline18";
export { BarsFilterOutline18 as ListFilter } from "./nucleo/BarsFilterOutline18";
export { LockOutline18 as Lock } from "./nucleo/LockOutline18";
export { ArrowDoorOutOutline18 as LogOut } from "./nucleo/ArrowDoorOutOutline18";
export { EnvelopeOutline18 as Mail } from "./nucleo/EnvelopeOutline18";
export { EnvelopeCheckOutline18 as MailCheck } from "./nucleo/EnvelopeCheckOutline18";
export { ExpandOutline18 as Maximize } from "./nucleo/ExpandOutline18";
export { MenuBarsOutline18 as Menu } from "./nucleo/MenuBarsOutline18";
export { ChatBubbleOutline18 as MessageSquare } from "./nucleo/ChatBubbleOutline18";
export { MicrophoneOutline18 as Mic } from "./nucleo/MicrophoneOutline18";
export { MicrophoneSlashOutline18 as MicOff } from "./nucleo/MicrophoneSlashOutline18";
export { MinusOutline18 as Minus } from "./nucleo/MinusOutline18";
export { MoonOutline18 as Moon } from "./nucleo/MoonOutline18";
export { DotsOutline18 as MoreHorizontal } from "./nucleo/DotsOutline18";
export { ResizeYOutline18 as MoveVertical } from "./nucleo/ResizeYOutline18";
export { PaletteOutline18 as Palette } from "./nucleo/PaletteOutline18";
export { SidebarLeftOutline18 as PanelLeft } from "./nucleo/SidebarLeftOutline18";
export { SidebarRightHideOutline18 as PanelRightClose } from "./nucleo/SidebarRightHideOutline18";
export { SidebarRightShowOutline18 as PanelRightOpen } from "./nucleo/SidebarRightShowOutline18";
export { MediaPauseOutline18 as Pause } from "./nucleo/MediaPauseOutline18";
export { CirclePauseOutline18 as PauseCircle } from "./nucleo/CirclePauseOutline18";
export { PencilOutline18 as Pencil } from "./nucleo/PencilOutline18";
export { PhoneSlashOutline18 as PhoneOff } from "./nucleo/PhoneSlashOutline18";
export { MediaPlayOutline18 as Play } from "./nucleo/MediaPlayOutline18";
export { CirclePlayOutline18 as PlayCircle } from "./nucleo/CirclePlayOutline18";
export { PlusOutline18 as Plus } from "./nucleo/PlusOutline18";
export { RefreshClockwiseOutline18 as RefreshCw } from "./nucleo/RefreshClockwiseOutline18";
export { RefreshAnticlockwiseOutline18 as RotateCcw } from "./nucleo/RefreshAnticlockwiseOutline18";
export { TableRowsOutline18 as Rows3 } from "./nucleo/TableRowsOutline18";
export { RulerOutline18 as Ruler } from "./nucleo/RulerOutline18";
export { ScaleFromBottomLeftOutline18 as Scaling } from "./nucleo/ScaleFromBottomLeftOutline18";
export { MagnifierOutline18 as Search } from "./nucleo/MagnifierOutline18";
export { DividerXOutline18 as SeparatorVertical } from "./nucleo/DividerXOutline18";
export { GearOutline18 as Settings } from "./nucleo/GearOutline18";
export { SlidersOutline18 as Settings2 } from "./nucleo/SlidersOutline18";
export { SquareArrowUpOutline18 as Share } from "./nucleo/SquareArrowUpOutline18";
export { NodesOutline18 as Share2 } from "./nucleo/NodesOutline18";
export { SparkleOutline18 as Sparkles } from "./nucleo/SparkleOutline18";
export { MediaStopOutline18 as Square } from "./nucleo/MediaStopOutline18";
export { CornerRadiusOutline18 as SquareRoundCorner } from "./nucleo/CornerRadiusOutline18";
export { SunOutline18 as Sun } from "./nucleo/SunOutline18";
export { TrashOutline18 as Trash2 } from "./nucleo/TrashOutline18";
export { TextOutline18 as Type } from "./nucleo/TextOutline18";
export { UploadOutline18 as Upload } from "./nucleo/UploadOutline18";
export { UserOutline18 as User } from "./nucleo/UserOutline18";
export { UserSettingsOutline18 as UserCog } from "./nucleo/UserSettingsOutline18";
export { UserPlusOutline18 as UserPlus } from "./nucleo/UserPlusOutline18";
export { UsersOutline18 as Users } from "./nucleo/UsersOutline18";
export { VideoOutline18 as Video } from "./nucleo/VideoOutline18";
export { VideoOffOutline18 as VideoOff } from "./nucleo/VideoOffOutline18";
export { VolumeOutline18 as Volume2 } from "./nucleo/VolumeOutline18";
export { XmarkOutline18 as X } from "./nucleo/XmarkOutline18";
export { CircleXmarkOutline18 as XCircle } from "./nucleo/CircleXmarkOutline18";
