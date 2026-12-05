export default function HighRiskBanner({ categories }: { categories: string[] }) {
  if (categories.length === 0) return null;
  return (
    <div className="banner banner-danger" role="alert">
      <h2>Sprawa wysokiego ryzyka: skontaktuj się z prawnikiem</h2>
      <p>
        Ten temat obejmuje: <strong>{categories.join(', ')}</strong>. ePapug nie ocenia szans, nie przewiduje wyniku
        sprawy i nie zastępuje prawnika. W sytuacji zagrożenia życia lub bezpieczeństwa dzwoń pod <a href="tel:112">112</a>.
      </p>
      <p>
        Skorzystaj z pomocy adwokata, radcy prawnego lub — w sprawach karnych — ustanowionego obrońcy. Informacje w
        aplikacji mogą nie odpowiadać Twojemu stanowi faktycznemu.
      </p>
    </div>
  );
}
