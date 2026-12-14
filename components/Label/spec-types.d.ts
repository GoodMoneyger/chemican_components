/**
 * Label templates and filled labels, schema version 1. Generated from the Pydantic models; do not edit.
 */
export interface LabelSpec {
    [k: string]: unknown;
}
/**
 * This interface was referenced by `LabelSpec`'s JSON-Schema
 * via the `definition` "AiFieldResult".
 */
export interface AiFieldResult {
    /**
     * For dropped_essential: what did not fit.
     */
    droppedText?: string | null;
    key: string;
    /**
     * Short reason when the status is not ok.
     */
    reason?: string | null;
    /**
     * The SDS text the answer was built from.
     */
    sourceText?: string | null;
    status?: "ok" | "missing_in_sds" | "dropped_essential" | "bad_format" | "conflict";
    text?: string;
}
/**
 * This interface was referenced by `LabelSpec`'s JSON-Schema
 * via the `definition` "AiFillField".
 */
export interface AiFillField {
    /**
     * Read only these SDS values. None: read the whole SDS markdown.
     */
    inputs?: {
        /**
         * This interface was referenced by `undefined`'s JSON-Schema definition
         * via the `patternProperty` "^[a-z][a-z0-9_]*(\.[a-z0-9_]+)*$".
         */
        [k: string]: string | string[] | null;
    } | null;
    instruction: string;
    key: string;
    /**
     * The answer must not be longer.
     */
    maxChars?: number | null;
    /**
     * Sections to look at first when reading the whole SDS; a hint, not a filter.
     */
    sdsSections?: number[];
}
/**
 * This interface was referenced by `LabelSpec`'s JSON-Schema
 * via the `definition` "AiFillRequest".
 */
export interface AiFillRequest {
    /**
     * The customer; None for staff previews of global templates.
     */
    companyId?: string | null;
    /**
     * @minItems 1
     */
    fields: [AiFillField, ...AiFillField[]];
    language: "ja" | "en";
    /**
     * SDS markdown by section; sent only when a field reads the whole SDS.
     */
    markdown?: {
        [k: string]: string;
    };
    schemaVersion?: 1;
    sdsId: string;
    sdsUpdatedAt: string;
}
/**
 * This interface was referenced by `LabelSpec`'s JSON-Schema
 * via the `definition` "AiFillResponse".
 */
export interface AiFillResponse {
    fields: AiFieldResult[];
    usage?: AiUsage | null;
}
/**
 * This interface was referenced by `LabelSpec`'s JSON-Schema
 * via the `definition` "AiUsage".
 */
export interface AiUsage {
    inputTokens?: number;
    outputTokens?: number;
}
/**
 * Written by the AI from the SDS; customers have to check it.
 *
 * This interface was referenced by `LabelSpec`'s JSON-Schema
 * via the `definition` "AiSource".
 */
export interface AiSource {
    /**
     * Read only these SDS values. Leave out to read the whole SDS markdown.
     */
    inputs?: string[] | null;
    instruction: string;
    /**
     * Sections to look at first when reading the whole SDS.
     */
    sdsSections?: number[];
    type: "ai";
}
/**
 * This interface was referenced by `LabelSpec`'s JSON-Schema
 * via the `definition` "Asset".
 *
 * This interface was referenced by `undefined`'s JSON-Schema definition
 * via the `patternProperty` "^[a-z][a-z0-9_]*$".
 */
export interface Asset {
    mimeType: "image/png" | "image/jpeg" | "image/svg+xml";
    /**
     * An image uploaded to the template (`assets/<name>`, as the upload returns it), or a PNG or JPEG data URL.
     */
    path: string;
}
/**
 * This interface was referenced by `LabelSpec`'s JSON-Schema
 * via the `definition` "BarcodeElement".
 */
export interface BarcodeElement {
    field?: string | null;
    h: number;
    humanReadable?: boolean;
    id: string;
    /**
     * What the import took the element for, e.g. product_name or supplier.
     */
    role?: string | null;
    /**
     * Degrees clockwise around the centre of the box.
     */
    rotation?: number;
    symbology: "ean13" | "code128" | "gs1_128" | "qr" | "datamatrix";
    type: "barcode";
    value?: string | null;
    w: number;
    x: number;
    y: number;
}
/**
 * This interface was referenced by `LabelSpec`'s JSON-Schema
 * via the `definition` "Box".
 */
export interface Box {
    h: number;
    w: number;
    x: number;
    y: number;
}
/**
 * This interface was referenced by `LabelSpec`'s JSON-Schema
 * via the `definition` "CheckRequest".
 */
export interface CheckRequest {
    forDownload?: boolean;
    template: TemplateRef;
    /**
     * LabelValues; checked against the format first.
     */
    values: {
        [k: string]: unknown;
    };
}
/**
 * This interface was referenced by `LabelSpec`'s JSON-Schema
 * via the `definition` "TemplateRef".
 */
export interface TemplateRef {
    templateId: string;
    version: number;
}
/**
 * This interface was referenced by `LabelSpec`'s JSON-Schema
 * via the `definition` "CheckResult".
 */
export interface CheckResult {
    /**
     * What blocks saving (or downloading); empty means fine.
     */
    problems: ValueProblem[];
}
/**
 * One reason a label cannot be saved or downloaded. The label editor turns the code into a message.
 *
 * This interface was referenced by `LabelSpec`'s JSON-Schema
 * via the `definition` "ValueProblem".
 */
export interface ValueProblem {
    code: "unknown_field" | "wrong_kind" | "too_long" | "per_print_not_saved" | "empty";
    key: string;
    /**
     * too_long: the value's length.
     */
    length?: number | null;
    /**
     * too_long: the field's character limit.
     */
    limit?: number | null;
}
/**
 * A company value: the same on all labels of one company.
 *
 * This interface was referenced by `LabelSpec`'s JSON-Schema
 * via the `definition` "CompanySource".
 */
export interface CompanySource {
    /**
     * Company value key, e.g. name, address, emergency_phone or logo.
     */
    key: string;
    type: "company";
}
/**
 * This interface was referenced by `LabelSpec`'s JSON-Schema
 * via the `definition` "Field".
 */
export interface Field {
    key: string;
    kind?: "text" | "statement_list" | "pictogram_list" | "image";
    /**
     * Name shown to staff and customers.
     */
    label: string;
    maxChars?: number | null;
    required?: boolean;
    source: SdsSource | RuleSource | AiSource | FixedSource | CompanySource | ManualSource | PerPrintSource;
}
/**
 * Copied from the SDS data, with simple formatting.
 *
 * This interface was referenced by `LabelSpec`'s JSON-Schema
 * via the `definition` "SdsSource".
 */
export interface SdsSource {
    format?: SdsFormat | null;
    /**
     * Structured SDS value, e.g. product.name or section2.h_statements.
     */
    path: string;
    type: "sds";
}
/**
 * Simple formatting for SDS data copied as is.
 *
 * This interface was referenced by `LabelSpec`'s JSON-Schema
 * via the `definition` "SdsFormat".
 */
export interface SdsFormat {
    /**
     * Joins list values, e.g. 「、」 or a line break.
     */
    join?: string | null;
    /**
     * Joins statements instead of join when they fit better that way, e.g. 「。」.
     */
    joinWhenTight?: string | null;
    /**
     * Keeps only the first N list items.
     */
    limit?: number | null;
    /**
     * Format for each item. Statements take {code} and {text}, e.g. "{code} {text}"; components take {name}, {cas} and {concentration}, e.g. "{name} {concentration}". Other placeholders are dropped.
     */
    pattern?: string | null;
}
/**
 * Built from SDS data by fixed code, for exact legal text.
 *
 * This interface was referenced by `LabelSpec`'s JSON-Schema
 * via the `definition` "RuleSource".
 */
export interface RuleSource {
    params?: {
        [k: string]: string | number | boolean;
    };
    /**
     * Name of the rule, e.g. fire_service_act.
     */
    rule: string;
    type: "rule";
}
/**
 * The same value on every label made from this template.
 *
 * This interface was referenced by `LabelSpec`'s JSON-Schema
 * via the `definition` "FixedSource".
 */
export interface FixedSource {
    type: "fixed";
    /**
     * The text; for an image field, the key of one of the template's assets.
     */
    value: string;
}
/**
 * Typed by the customer in the editor and saved with the label.
 *
 * This interface was referenced by `LabelSpec`'s JSON-Schema
 * via the `definition` "ManualSource".
 */
export interface ManualSource {
    default?: string | null;
    placeholder?: string | null;
    type: "manual";
}
/**
 * Asked at every download and not saved with the label, e.g. lot number or production date.
 *
 * This interface was referenced by `LabelSpec`'s JSON-Schema
 * via the `definition` "PerPrintSource".
 */
export interface PerPrintSource {
    /**
     * May be left blank, e.g. to stamp the lot on later.
     */
    allowBlank?: boolean;
    default?: "today" | null;
    format?: "text" | "date";
    maxLength?: number | null;
    type: "per_print";
}
/**
 * At most one of text, statements, pictograms or image is set; none set means the field is empty.
 *
 * This interface was referenced by `LabelSpec`'s JSON-Schema
 * via the `definition` "FieldValue".
 *
 * This interface was referenced by `undefined`'s JSON-Schema definition
 * via the `patternProperty` "^[a-z][a-z0-9_]*$".
 */
export interface FieldValue {
    /**
     * Short reason when the status is not ok.
     */
    detail?: string | null;
    /**
     * The part of the source the AI left out.
     */
    droppedText?: string | null;
    /**
     * Asset path, e.g. the company logo.
     */
    image?: string | null;
    origin: "sds" | "rule" | "ai" | "fixed" | "company" | "manual" | "per_print" | "edited";
    pictograms?: ("GHS01" | "GHS02" | "GHS03" | "GHS04" | "GHS05" | "GHS06" | "GHS07" | "GHS08" | "GHS09")[] | null;
    /**
     * The SDS text the value was built from.
     */
    sourceText?: string | null;
    statements?: Statement[] | null;
    status?: "ok" | "missing_in_sds" | "dropped_essential" | "bad_format" | "conflict" | "does_not_fit" | "not_set" | "stand_in" | "unchecked";
    text?: string | null;
}
/**
 * One hazard (H) or precautionary (P) statement. Combined codes look like P303+P361+P353.
 *
 * This interface was referenced by `LabelSpec`'s JSON-Schema
 * via the `definition` "Statement".
 */
export interface Statement {
    code?: string | null;
    text: string;
}
/**
 * This interface was referenced by `LabelSpec`'s JSON-Schema
 * via the `definition` "FillRequest".
 */
export interface FillRequest {
    /**
     * Task token for the AI agent; needed for AI fields.
     */
    aiToken?: string | null;
    companyId: string;
    /**
     * name, address, phone, emergency_phone, logo, ... as the company has set them. A missing, null or blank value fills as not_set.
     */
    companyValues?: {
        [k: string]: string | null;
    };
    sds: SdsInput;
    template: TemplateRef;
}
/**
 * This interface was referenced by `LabelSpec`'s JSON-Schema
 * via the `definition` "SdsInput".
 */
export interface SdsInput {
    language: "ja" | "en";
    /**
     * SDS markdown by section number, the sections `markdown_sections(template)` asks for.
     */
    markdown?: {
        [k: string]: string;
    };
    product: SdsProduct;
    schemaVersion?: 1;
    sdsId: string;
    /**
     * When the SDS data was last changed, so a label can tell which state of the SDS it was filled from.
     */
    sdsUpdatedAt: string;
    section1?: SdsSupplier;
    section14?: SdsSection14;
    section15?: SdsSection15;
    section2?: SdsSection2;
    section3?: SdsSection3;
}
/**
 * This interface was referenced by `LabelSpec`'s JSON-Schema
 * via the `definition` "SdsProduct".
 */
export interface SdsProduct {
    code?: string | null;
    name: string;
    nameEn?: string | null;
}
/**
 * Section 1: who supplies the product.
 *
 * This interface was referenced by `LabelSpec`'s JSON-Schema
 * via the `definition` "SdsSupplier".
 */
export interface SdsSupplier {
    address?: string | null;
    emergencyPhone?: string | null;
    name?: string | null;
    phone?: string | null;
}
/**
 * This interface was referenced by `LabelSpec`'s JSON-Schema
 * via the `definition` "SdsSection14".
 */
export interface SdsSection14 {
    hazardClass?: string | null;
    packingGroup?: string | null;
    properShippingName?: string | null;
    unNumber?: string | null;
}
/**
 * This interface was referenced by `LabelSpec`'s JSON-Schema
 * via the `definition` "SdsSection15".
 */
export interface SdsSection15 {
    laws?: SdsLawEntry[];
}
/**
 * One law from section 15, with its classification words in order, for rule fields.
 *
 * This interface was referenced by `LabelSpec`'s JSON-Schema
 * via the `definition` "SdsLawEntry".
 */
export interface SdsLawEntry {
    /**
     * e.g. 第4類, 第2石油類, 危険等級Ⅲ, 水溶性
     */
    items: string[];
    /**
     * e.g. 消防法
     */
    law: string;
}
/**
 * This interface was referenced by `LabelSpec`'s JSON-Schema
 * via the `definition` "SdsSection2".
 */
export interface SdsSection2 {
    hStatements?: SdsStatement[];
    pStatements?: PrecautionaryStatements;
    pictograms?: ("GHS01" | "GHS02" | "GHS03" | "GHS04" | "GHS05" | "GHS06" | "GHS07" | "GHS08" | "GHS09")[];
    /**
     * 危険 or 警告 (Danger or Warning); none when not classified.
     */
    signalWord?: string | null;
}
/**
 * One H or P statement as the SDS gives it. Combined codes look like P303+P361+P353.
 *
 * This interface was referenced by `LabelSpec`'s JSON-Schema
 * via the `definition` "SdsStatement".
 */
export interface SdsStatement {
    code?: string | null;
    text: string;
    /**
     * official: the JIS Z 7253 wording for the code. sds: the SDS's own text, for statements without a code and for statements whose official wording has a blank (…) the SDS fills in.
     */
    wording?: "official" | "sds";
}
/**
 * P statements by group (`p_group()` in sds_paths.py), each group in the order of the SDS.
 * Statements without a code go to `general`.
 *
 * This interface was referenced by `LabelSpec`'s JSON-Schema
 * via the `definition` "PrecautionaryStatements".
 */
export interface PrecautionaryStatements {
    disposal?: SdsStatement[];
    general?: SdsStatement[];
    prevention?: SdsStatement[];
    response?: SdsStatement[];
    storage?: SdsStatement[];
}
/**
 * This interface was referenced by `LabelSpec`'s JSON-Schema
 * via the `definition` "SdsSection3".
 */
export interface SdsSection3 {
    components?: SdsComponent[];
}
/**
 * This interface was referenced by `LabelSpec`'s JSON-Schema
 * via the `definition` "SdsComponent".
 */
export interface SdsComponent {
    cas?: string | null;
    /**
     * As written in the SDS, e.g. "10 - 20 %".
     */
    concentration?: string | null;
    name: string;
}
/**
 * This interface was referenced by `LabelSpec`'s JSON-Schema
 * via the `definition` "FillResult".
 */
export interface FillResult {
    aiUsage?: AiUsage | null;
    sdsId: string;
    sdsUpdatedAt: string;
    template: TemplateRef;
    values: LabelValues;
}
/**
 * This interface was referenced by `LabelSpec`'s JSON-Schema
 * via the `definition` "LabelValues".
 */
export interface LabelValues {
    schemaVersion?: 1;
    values: {
        [k: string]: FieldValue;
    };
}
/**
 * A static image from the template's assets, or an image field such as the company logo.
 *
 * This interface was referenced by `LabelSpec`'s JSON-Schema
 * via the `definition` "ImageElement".
 */
export interface ImageElement {
    asset?: string | null;
    field?: string | null;
    h: number;
    id: string;
    objectFit?: "contain" | "cover" | "fill";
    /**
     * What the import took the element for, e.g. product_name or supplier.
     */
    role?: string | null;
    /**
     * Degrees clockwise around the centre of the box.
     */
    rotation?: number;
    type: "image";
    w: number;
    x: number;
    y: number;
}
/**
 * A draft template plus what staff need to check it.
 *
 * This interface was referenced by `LabelSpec`'s JSON-Schema
 * via the `definition` "ImportResult".
 */
export interface ImportResult {
    /**
     * 0 to 1 per element; low values need a check.
     */
    confidence?: {
        [k: string]: number;
    };
    document: TemplateDocument;
    /**
     * What the sample label said, so the draft can be shown filled in.
     */
    sampleValues?: LabelValues | null;
    source: ImportSource;
    /**
     * Data URL of the rendered sample page, to compare against.
     */
    tracePng?: string | null;
    warnings?: string[];
}
/**
 * This interface was referenced by `LabelSpec`'s JSON-Schema
 * via the `definition` "TemplateDocument".
 */
export interface TemplateDocument {
    assets?: {
        [k: string]: Asset;
    };
    elements: (TextElement | RectElement | LineElement | PathElement | ImageElement | PictogramAreaElement | BarcodeElement | TableElement)[];
    fields: Field[];
    language: "ja" | "en";
    page: Page;
    schemaVersion?: 1;
}
/**
 * This interface was referenced by `LabelSpec`'s JSON-Schema
 * via the `definition` "TextElement".
 */
export interface TextElement {
    columnGapMm?: number;
    /**
     * Text flows into this many columns of equal width.
     */
    columns?: number;
    /**
     * Literal text with {{field_key}} placeholders.
     */
    content: string;
    fit?: TextFit | null;
    h: number;
    id: string;
    /**
     * What the import took the element for, e.g. product_name or supplier.
     */
    role?: string | null;
    /**
     * Degrees clockwise around the centre of the box.
     */
    rotation?: number;
    style: TextStyle;
    type: "text";
    w: number;
    x: number;
    y: number;
}
/**
 * Room a text may take when the filled value is longer than the sample.
 *
 * This interface was referenced by `LabelSpec`'s JSON-Schema
 * via the `definition` "TextFit".
 */
export interface TextFit {
    grow?: "down" | "up" | "both";
    maxBox: Box;
    /**
     * Smallest size the text may shrink to; below that the field does not fit.
     */
    minFontSizePt: number;
    /**
     * The text never breaks into more lines; it only shrinks, down to the smallest size.
     */
    singleLine?: boolean | null;
}
/**
 * This interface was referenced by `LabelSpec`'s JSON-Schema
 * via the `definition` "TextStyle".
 */
export interface TextStyle {
    color?: string;
    fontFamily?: string;
    fontSizePt: number;
    fontStyle?: "normal" | "italic";
    fontWeight?: "normal" | "bold";
    /**
     * Extra space between characters, in em.
     */
    letterSpacingEm?: number;
    /**
     * Baseline pitch divided by font size.
     */
    lineHeight?: number;
    textAlign?: "left" | "center" | "right" | "justify";
    /**
     * Indent of lines filled from a field, e.g. statements under fixed headings.
     */
    valueIndentMm?: number;
    verticalAlign?: "top" | "middle" | "bottom";
}
/**
 * This interface was referenced by `LabelSpec`'s JSON-Schema
 * via the `definition` "RectElement".
 */
export interface RectElement {
    cornerRadiusMm?: number;
    h: number;
    id: string;
    /**
     * What the import took the element for, e.g. product_name or supplier.
     */
    role?: string | null;
    /**
     * Degrees clockwise around the centre of the box.
     */
    rotation?: number;
    style?: ShapeStyle;
    type: "rect";
    w: number;
    x: number;
    y: number;
}
/**
 * This interface was referenced by `LabelSpec`'s JSON-Schema
 * via the `definition` "ShapeStyle".
 */
export interface ShapeStyle {
    fill?: string | null;
    opacity?: number;
    stroke?: string | null;
    strokeWidthMm?: number;
}
/**
 * This interface was referenced by `LabelSpec`'s JSON-Schema
 * via the `definition` "LineElement".
 */
export interface LineElement {
    h: number;
    id: string;
    /**
     * What the import took the element for, e.g. product_name or supplier.
     */
    role?: string | null;
    /**
     * Degrees clockwise around the centre of the box.
     */
    rotation?: number;
    style?: ShapeStyle;
    type: "line";
    w: number;
    x: number;
    x1: number;
    x2: number;
    y: number;
    y1: number;
    y2: number;
}
/**
 * This interface was referenced by `LabelSpec`'s JSON-Schema
 * via the `definition` "PathElement".
 */
export interface PathElement {
    /**
     * SVG path data in mm.
     */
    d: string;
    evenOdd?: boolean;
    h: number;
    id: string;
    /**
     * What the import took the element for, e.g. product_name or supplier.
     */
    role?: string | null;
    /**
     * Degrees clockwise around the centre of the box.
     */
    rotation?: number;
    style?: ShapeStyle;
    type: "path";
    w: number;
    x: number;
    y: number;
}
/**
 * Lays out 1 to max_count GHS pictograms from a pictogram_list field.
 *
 * This interface was referenced by `LabelSpec`'s JSON-Schema
 * via the `definition` "PictogramAreaElement".
 */
export interface PictogramAreaElement {
    align?: "start" | "center" | "end";
    direction?: "row" | "column";
    field: string;
    gapMm?: number;
    h: number;
    id: string;
    maxCount?: number;
    /**
     * What the import took the element for, e.g. product_name or supplier.
     */
    role?: string | null;
    /**
     * Degrees clockwise around the centre of the box.
     */
    rotation?: number;
    type: "pictogram_area";
    w: number;
    x: number;
    y: number;
}
/**
 * Table rules as found on the sample label. Cells give text fields a natural max box.
 *
 * This interface was referenced by `LabelSpec`'s JSON-Schema
 * via the `definition` "TableElement".
 */
export interface TableElement {
    cells?: TableCell[];
    h: number;
    id: string;
    /**
     * What the import took the element for, e.g. product_name or supplier.
     */
    role?: string | null;
    /**
     * Degrees clockwise around the centre of the box.
     */
    rotation?: number;
    rules?: TableRule[];
    type: "table";
    w: number;
    x: number;
    y: number;
}
/**
 * This interface was referenced by `LabelSpec`'s JSON-Schema
 * via the `definition` "TableCell".
 */
export interface TableCell {
    col: number;
    colSpan?: number;
    h: number;
    row: number;
    rowSpan?: number;
    w: number;
    x: number;
    y: number;
}
/**
 * This interface was referenced by `LabelSpec`'s JSON-Schema
 * via the `definition` "TableRule".
 */
export interface TableRule {
    color?: string;
    widthMm: number;
    x1: number;
    x2: number;
    y1: number;
    y2: number;
}
/**
 * This interface was referenced by `LabelSpec`'s JSON-Schema
 * via the `definition` "Page".
 */
export interface Page {
    heightMm: number;
    widthMm: number;
}
/**
 * This interface was referenced by `LabelSpec`'s JSON-Schema
 * via the `definition` "ImportSource".
 */
export interface ImportSource {
    filename: string;
    /**
     * vector: the PDF has a text layer. ocr: text was recovered from an image.
     */
    method: "vector" | "ocr";
    pageIndex: number;
    pages: number;
}
/**
 * A saved label as PDF. The caller checks the values first (`/check` with `for_download`).
 *
 * This interface was referenced by `LabelSpec`'s JSON-Schema
 * via the `definition` "PdfRequest".
 */
export interface PdfRequest {
    /**
     * A label never saved: printed with a watermark.
     */
    draft?: boolean;
    /**
     * This print's per-print values (lot, date ...) by field key; a missing one stays blank.
     */
    printValues?: {
        [k: string]: string;
    };
    template: TemplateRef;
    /**
     * The saved LabelValues, without per-print values.
     */
    values: {
        [k: string]: unknown;
    };
}
/**
 * This interface was referenced by `LabelSpec`'s JSON-Schema
 * via the `definition` "Preview".
 */
export interface Preview {
    sdsId: string;
    values: LabelValues;
}
/**
 * This interface was referenced by `LabelSpec`'s JSON-Schema
 * via the `definition` "PreviewRequest".
 */
export interface PreviewRequest {
    /**
     * stand_in fills AI fields by rule (chosen inputs, or the chosen sections' markdown, cut to the field's max_chars) so a template can be checked for overflow without AI.
     */
    aiMode?: "agent" | "stand_in";
    /**
     * Task token for the AI agent; not needed for stand_in.
     */
    aiToken?: string | null;
    /**
     * The customer whose values are used, if any.
     */
    companyId?: string | null;
    companyValues?: {
        [k: string]: string | null;
    };
    /**
     * @minItems 1
     * @maxItems 3
     */
    sds: [SdsInput] | [SdsInput, SdsInput] | [SdsInput, SdsInput, SdsInput];
}
/**
 * This interface was referenced by `LabelSpec`'s JSON-Schema
 * via the `definition` "PreviewResult".
 */
export interface PreviewResult {
    aiUsage?: AiUsage | null;
    /**
     * The draft that was filled, as returned by the templates API.
     */
    draftGeneration: string;
    previews: Preview[];
}
/**
 * This interface was referenced by `LabelSpec`'s JSON-Schema
 * via the `definition` "TemplateAccess".
 */
export interface TemplateAccess {
    /**
     * Company id.
     */
    company: string;
    /**
     * Department ids, sub-departments included. None means the whole company; an empty list is refused, so removing the last department cannot hide the template from everyone.
     */
    departments?: [string, ...string[]] | null;
}
