export const currencyFormatter = new Intl.NumberFormat("ru-RU", {
    style: "currency",
    currency: "RUB",
    maximumFractionDigits: 0,
});

export const numberFormatter = new Intl.NumberFormat("ru-RU", {
    maximumFractionDigits: 2,
});

export const formatCurrency = (value: number) =>
    currencyFormatter.format(value);

export const formatNumber = (value: number) => numberFormatter.format(value);

export const formatDate = (value: string) =>
    new Intl.DateTimeFormat("ru-RU", {
        day: "2-digit",
        month: "short",
        year: "numeric",
    }).format(new Date(`${value}T00:00:00`));

export const toNumber = (value: FormDataEntryValue | null) =>
    Number(value || 0);

export const toStringValue = (value: FormDataEntryValue | null) =>
    String(value || "");
