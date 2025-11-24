import React, {useMemo} from 'react';
import {View, Dimensions} from 'react-native';
import {SvgXml} from 'react-native-svg';
import {createChinaMap} from '../../../svgs/China';
import {createWorldMap} from '../../../svgs/World';
import {continentMapping} from './flowMenu';

const {width, height} = Dimensions.get('window');

interface MapComponentProps {
  selectedCountry: string | null;
  viewBox: string;
  locations: string[];
}

// 定义各省份的视图范围
export const provinceViewBoxes = {
  // 华北地区
  Beijing: '500 150 100 100', // 北京
  Tianjin: '500 150 100 100', // 天津
  Hebei: '500 150 100 100', // 河北
  Shanxi: '420 150 150 150', // 山西
  NeiMenggu: '300 30 380 380', // 内蒙古

  // 东北地区
  Liaoning: '520 100 200 200', // 辽宁
  Jilin: '600 80 160 160', // 吉林
  Heilongjiang: '600 0 220 220', // 黑龙江

  // 华东地区
  Shanghai: '540 230 100 100', // 上海
  Jiangsu: '540 220 100 100', // 江苏
  Zhejiang: '540 260 100 100', // 浙江
  Anhui: '500 240 100 100', // 安徽
  Fujian: '520 260 100 100', // 福建
  Jiangxi: '480 250 120 120', // 江西
  Shandong: '500 150 160 160', // 山东

  // 华中地区
  Henan: '440 160 160 160', // 河南
  Hubei: '420 200 160 160', // 湖北
  Hunan: '420 240 160 160', // 湖南

  // 华南地区
  Guangdong: '420 250 160 160', // 广东
  Guangxi: '380 250 160 160', // 广西
  Hainan: '400 300 120 120', // 海南

  // 西南地区
  Chongqing: '360 200 160 160', // 重庆
  Sichuan: '300 220 160 160', // 四川
  Guizhou: '360 220 160 160', // 贵州
  Yunnan: '300 450 160 160', // 云南
  Tibet: '30 50 280 280', // 西藏

  // 西北地区
  ShanXi: '380 180 160 160', // 陕西
  Gansu: '240 150 200 200', // 甘肃
  Qinghai: '200 150 220 220', // 青海
  Ningxia: '320 160 160 160', // 宁夏
  Xinjiang: '0 100 300 300', // 新疆

  // 特别行政区
  HongKong: '480 300 80 80', // 香港
  Macau: '480 300 80 80', // 澳门
  Taiwan: '500 290 160 160', // 台湾
};

export const worldViewBoxes = {
  Asia: `280 -100 ${width * 0.25} ${height * 0.8}`,
  Oceania: `280 100 ${width * 0.25} ${height * 0.95}`,
  North_America: `60 -150 ${width * 0.2} ${height * 0.85}`,
  South_America: `100 200 ${width * 0.2} ${height * 0.8}`,
  Africa: `180 -50 ${width * 0.25} ${height * 0.95}`,
  Europe: `170 -130 ${width * 0.2} ${height * 0.8}`,
};

export const MapComponent: React.FC<MapComponentProps> = ({
  selectedCountry,
  viewBox,
  locations,
}) => {
  const defaultWorldViewBox = `300 -50 ${width * 0.3} ${height * 0.75}`;

  const getChineseProvinces = () => {
    return locations
      .filter(location => location.startsWith('China-'))
      .map(location => location.split('-')[1]);
  };

  const {currentViewBox, isChina, provinces} = useMemo(() => {
    if (!selectedCountry) {
      return {
        currentViewBox: defaultWorldViewBox,
        isChina: false,
        provinces: [],
      };
    }

    if (selectedCountry === 'China') {
      return {
        currentViewBox: '0 0 780 580',
        isChina: true,
        provinces: getChineseProvinces(),
      };
    }

    if (selectedCountry.startsWith('China-')) {
      return {
        currentViewBox: viewBox,
        isChina: true,
        provinces: getChineseProvinces(),
      };
    }

    const continent = continentMapping[selectedCountry];
    return {
      currentViewBox: worldViewBoxes[continent] || defaultWorldViewBox,
      isChina: false,
      provinces: [],
    };
  }, [selectedCountry, viewBox, locations]);

  if (isChina) {
    return (
      <View style={{width: '100%', height: '100%'}}>
        <SvgXml
          xml={createChinaMap({
            mapData: provinces,
            customViewBox: currentViewBox,
          })}
          width="100%"
          height="100%"
        />
      </View>
    );
  }

  return (
    <View style={{width: '100%', height: '100%'}}>
      <SvgXml
        xml={createWorldMap({customViewBox: currentViewBox})}
        width="100%"
        height="100%"
      />
    </View>
  );
};
