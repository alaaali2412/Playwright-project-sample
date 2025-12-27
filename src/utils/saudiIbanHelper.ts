export function generateRandomSaudiIban(): string {
  const countryCode = 'SA';
  const bankCode = '80'; // constant bank code
  const accountNumber = randomDigits(18);

  // Temporary IBAN with placeholder check digits
  const ibanWithoutChecksum = `${countryCode}00${bankCode}${accountNumber}`;

  const checkDigits = calculateIbanChecksum(ibanWithoutChecksum);

  return `${countryCode}${checkDigits}${bankCode}${accountNumber}`;
}

function randomDigits(length: number): string {
  return Array.from({ length }, () => Math.floor(Math.random() * 10)).join('');
}

/**
 * ISO 13616 IBAN checksum calculation (mod 97)
 */
function calculateIbanChecksum(iban: string): string {
  // Move country code and checksum to the end
  const rearranged =
    iban.slice(4) +
    iban.slice(0, 4);

  // Convert letters to numbers (A=10, B=11, ..., Z=35)
  const numericIban = rearranged
    .split('')
    .map(char =>
      char >= 'A' && char <= 'Z'
        ? (char.charCodeAt(0) - 55).toString()
        : char
    )
    .join('');

  // Perform mod-97 safely
  let remainder = 0;
  for (const digit of numericIban) {
    remainder = (remainder * 10 + Number(digit)) % 97;
  }

  const checksum = 98 - remainder;
  return checksum.toString().padStart(2, '0');
}