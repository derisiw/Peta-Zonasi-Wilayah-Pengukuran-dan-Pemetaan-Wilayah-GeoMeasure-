var wms_layers = [];


        var lyr_GoogleSatellite_0 = new ol.layer.Tile({
            'title': 'Google Satellite',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '<a href="https://www.google.at/permissions/geoguidelines/attr-guide.html">Map data ©2015 Google</a>',
                url: 'https://mt1.google.com/vt/lyrs=s&x={x}&y={y}&z={z}'
            })
        });
var format_ZonasiWilayahPengukuran_1 = new ol.format.GeoJSON();
var features_ZonasiWilayahPengukuran_1 = format_ZonasiWilayahPengukuran_1.readFeatures(json_ZonasiWilayahPengukuran_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_ZonasiWilayahPengukuran_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_ZonasiWilayahPengukuran_1.addFeatures(features_ZonasiWilayahPengukuran_1);
var lyr_ZonasiWilayahPengukuran_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_ZonasiWilayahPengukuran_1, 
                style: style_ZonasiWilayahPengukuran_1,
                popuplayertitle: 'Zonasi Wilayah Pengukuran',
                interactive: true,
    title: 'Zonasi Wilayah Pengukuran<br />\
    <img src="styles/legend/ZonasiWilayahPengukuran_1_0.png" /> Zona 1<br />\
    <img src="styles/legend/ZonasiWilayahPengukuran_1_1.png" /> Zona 2<br />\
    <img src="styles/legend/ZonasiWilayahPengukuran_1_2.png" /> Zona 3<br />\
    <img src="styles/legend/ZonasiWilayahPengukuran_1_3.png" /> Zona 4<br />' });

lyr_GoogleSatellite_0.setVisible(true);lyr_ZonasiWilayahPengukuran_1.setVisible(true);
var layersList = [lyr_GoogleSatellite_0,lyr_ZonasiWilayahPengukuran_1];
lyr_ZonasiWilayahPengukuran_1.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'NAMOBJ': 'Desa', 'FCODE': 'FCODE', 'REMARK': 'REMARK', 'METADATA': 'METADATA', 'SRS_ID': 'SRS_ID', 'KDBBPS': 'KDBBPS', 'KDCBPS': 'KDCBPS', 'KDCPUM': 'KDCPUM', 'KDEBPS': 'KDEBPS', 'KDEPUM': 'KDEPUM', 'KDPBPS': 'KDPBPS', 'KDPKAB': 'KDPKAB', 'KDPPUM': 'KDPPUM', 'LUASWH': 'Luas Wilayah', 'TIPADM': 'TIPADM', 'WADMKC': 'Kecamatan', 'WADMKD': 'WADMKD', 'WADMKK': 'WADMKK', 'WADMPR': 'WADMPR', 'WIADKC': 'WIADKC', 'WIADKK': 'WIADKK', 'WIADPR': 'WIADPR', 'WIADKD': 'WIADKD', 'UUPP': 'UUPP', 'LUAS': 'LUAS', 'ZONASIWILAYAHMUBA22_ZONA': 'Zonasi Wilayah GeoMeasure+', });
lyr_ZonasiWilayahPengukuran_1.set('fieldImages', {'OBJECTID': 'Hidden', 'NAMOBJ': 'TextEdit', 'FCODE': 'Hidden', 'REMARK': 'Hidden', 'METADATA': 'Hidden', 'SRS_ID': 'Hidden', 'KDBBPS': 'Hidden', 'KDCBPS': 'Hidden', 'KDCPUM': 'Hidden', 'KDEBPS': 'Hidden', 'KDEPUM': 'Hidden', 'KDPBPS': 'Hidden', 'KDPKAB': 'Hidden', 'KDPPUM': 'Hidden', 'LUASWH': 'Hidden', 'TIPADM': 'Hidden', 'WADMKC': 'TextEdit', 'WADMKD': 'Hidden', 'WADMKK': 'Hidden', 'WADMPR': 'Hidden', 'WIADKC': 'Hidden', 'WIADKK': 'Hidden', 'WIADPR': 'Hidden', 'WIADKD': 'Hidden', 'UUPP': 'Hidden', 'LUAS': 'Hidden', 'ZONASIWILAYAHMUBA22_ZONA': 'TextEdit', });
lyr_ZonasiWilayahPengukuran_1.set('fieldLabels', {'NAMOBJ': 'inline label - always visible', 'WADMKC': 'inline label - always visible', 'ZONASIWILAYAHMUBA22_ZONA': 'inline label - always visible', });
lyr_ZonasiWilayahPengukuran_1.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});