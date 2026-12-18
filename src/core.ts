// Core computations (zero dependencies, Node 22+ type stripping).
export interface Input { mean_temp_c:number; annual_rain_mm:number; temp_range_c:number; anomaly_c:number }
export interface Result { water_balance_mm:number; anomaly_f:number; rain_per_month_mm:number; seasonality_index:number; heat_load_index:number }
const r4=(x:number):number=>Math.round(x*10000)/10000;
export const DEMO_INPUT:Input={mean_temp_c:24.5,annual_rain_mm:1450,temp_range_c:9.5,anomaly_c:1.2};
export function compute(v:Input):Result{
  const mean_temp_c=v.mean_temp_c;const annual_rain_mm=v.annual_rain_mm;const temp_range_c=v.temp_range_c;const anomaly_c=v.anomaly_c;
  if(!isFinite(mean_temp_c)||mean_temp_c<-30||mean_temp_c>40||!isFinite(annual_rain_mm)||annual_rain_mm<0||annual_rain_mm>8000||!isFinite(temp_range_c)||temp_range_c<0||temp_range_c>60||!isFinite(anomaly_c)||anomaly_c<-5||anomaly_c>5) throw new Error("input out of range");
  const water_balance_mm=(annual_rain_mm - (mean_temp_c + anomaly_c) * 42.0);const anomaly_f=(anomaly_c * 1.8);const rain_per_month_mm=(annual_rain_mm / 12.0);const seasonality_index=(temp_range_c * 10.0 / (mean_temp_c + 40.0));const heat_load_index=((mean_temp_c + anomaly_c) * temp_range_c / 10.0);
  return {water_balance_mm:r4(water_balance_mm),anomaly_f:r4(anomaly_f),rain_per_month_mm:r4(rain_per_month_mm),seasonality_index:r4(seasonality_index),heat_load_index:r4(heat_load_index)};
}
export function demo():{input:Input;result:Result}{return {input:DEMO_INPUT,result:compute(DEMO_INPUT)}}
