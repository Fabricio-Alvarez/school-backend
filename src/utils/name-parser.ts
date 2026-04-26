type ParsedName = {
  firstName: string;
  middleName?: string;
  firstLastName: string;
  secondLastName?: string;
  fullName: string;
};

export function parseFullName(fullName: string): ParsedName {
  const cleaned = fullName.replace(/\s+/g, " ").trim();
  const parts = cleaned.split(" ");

  if (parts.length < 2) {
    return { firstName: cleaned, firstLastName: "", fullName: cleaned };
  }

  if (parts.length === 2) {
    return {
      firstName: parts[0],
      firstLastName: parts[1],
      fullName: cleaned,
    };
  }

  if (parts.length === 3) {
    return {
      firstName: parts[0],
      firstLastName: parts[1],
      secondLastName: parts[2],
      fullName: cleaned,
    };
  }

  return {
    firstName: parts[0],
    middleName: parts[1],
    firstLastName: parts[2],
    secondLastName: parts.slice(3).join(" "),
    fullName: cleaned,
  };
}
