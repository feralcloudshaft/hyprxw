// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import { api } from "../api";
import MarketDiagnosis from "../components/MarketDiagnosis";
import MarketWatchboardScreen from "../components/MarketWatchboardScreen";

export default function MarketWatchboard() {
  return <MarketWatchboardScreen load={api.marketWatchboard} diagnosis={<MarketDiagnosis load={api.marketDiagnosis} />} />;
}
