var wms_layers = [];


        var lyr_Positron_0 = new ol.layer.Tile({
            'title': 'Positron',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '<a href="https://cartodb.com/basemaps/">Map tiles by CartoDB, under CC BY 3.0. Data by OpenStreetMap, under ODbL.</a>',
                url: 'https://a.basemaps.cartocdn.com/light_all/{z}/{x}/{y}.png'
            })
        });
var format_kecamatan_genteng_ar_1 = new ol.format.GeoJSON();
var features_kecamatan_genteng_ar_1 = format_kecamatan_genteng_ar_1.readFeatures(json_kecamatan_genteng_ar_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_kecamatan_genteng_ar_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_kecamatan_genteng_ar_1.addFeatures(features_kecamatan_genteng_ar_1);
var lyr_kecamatan_genteng_ar_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_kecamatan_genteng_ar_1, 
                style: style_kecamatan_genteng_ar_1,
                popuplayertitle: 'kecamatan_genteng_ar',
                interactive: false,
                title: '<img src="styles/legend/kecamatan_genteng_ar_1.png" /> kecamatan_genteng_ar'
            });
var format_Unionunion_2 = new ol.format.GeoJSON();
var features_Unionunion_2 = format_Unionunion_2.readFeatures(json_Unionunion_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Unionunion_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Unionunion_2.addFeatures(features_Unionunion_2);
var lyr_Unionunion_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Unionunion_2, 
                style: style_Unionunion_2,
                popuplayertitle: 'Union — union',
                interactive: false,
                title: '<img src="styles/legend/Unionunion_2.png" /> Union — union'
            });
var format_jalan_clean_3 = new ol.format.GeoJSON();
var features_jalan_clean_3 = format_jalan_clean_3.readFeatures(json_jalan_clean_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_jalan_clean_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_jalan_clean_3.addFeatures(features_jalan_clean_3);
var lyr_jalan_clean_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_jalan_clean_3, 
                style: style_jalan_clean_3,
                popuplayertitle: 'jalan_clean',
                interactive: false,
                title: '<img src="styles/legend/jalan_clean_3.png" /> jalan_clean'
            });
var format_HalteKecamatanGenteng_4 = new ol.format.GeoJSON();
var features_HalteKecamatanGenteng_4 = format_HalteKecamatanGenteng_4.readFeatures(json_HalteKecamatanGenteng_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_HalteKecamatanGenteng_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_HalteKecamatanGenteng_4.addFeatures(features_HalteKecamatanGenteng_4);
var lyr_HalteKecamatanGenteng_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_HalteKecamatanGenteng_4, 
                style: style_HalteKecamatanGenteng_4,
                popuplayertitle: 'Halte Kecamatan Genteng',
                interactive: true,
    title: 'Halte Kecamatan Genteng<br />\
    <img src="styles/legend/HalteKecamatanGenteng_4_0.png" /> Halte Balai Kota<br />\
    <img src="styles/legend/HalteKecamatanGenteng_4_1.png" /> Halte Bambu Runcing<br />\
    <img src="styles/legend/HalteKecamatanGenteng_4_2.png" /> Halte Basra<br />\
    <img src="styles/legend/HalteKecamatanGenteng_4_3.png" /> Halte Cak Durasim A<br />\
    <img src="styles/legend/HalteKecamatanGenteng_4_4.png" /> Halte Cak Durasim B<br />\
    <img src="styles/legend/HalteKecamatanGenteng_4_5.png" /> Halte Embong Kemiri<br />\
    <img src="styles/legend/HalteKecamatanGenteng_4_6.png" /> Halte Embong Malang<br />\
    <img src="styles/legend/HalteKecamatanGenteng_4_7.png" /> Halte Embong Malang 2<br />\
    <img src="styles/legend/HalteKecamatanGenteng_4_8.png" /> Halte Embong Wungu<br />\
    <img src="styles/legend/HalteKecamatanGenteng_4_9.png" /> Halte Genteng Kali A<br />\
    <img src="styles/legend/HalteKecamatanGenteng_4_10.png" /> Halte Genteng Kali B<br />\
    <img src="styles/legend/HalteKecamatanGenteng_4_11.png" /> Halte Gondosuli<br />\
    <img src="styles/legend/HalteKecamatanGenteng_4_12.png" /> Halte Grand City<br />\
    <img src="styles/legend/HalteKecamatanGenteng_4_13.png" /> Halte Gubernur Suryo<br />\
    <img src="styles/legend/HalteKecamatanGenteng_4_14.png" /> Halte Jaksa Agung Suprapto<br />\
    <img src="styles/legend/HalteKecamatanGenteng_4_15.png" /> Halte Jimerto<br />\
    <img src="styles/legend/HalteKecamatanGenteng_4_16.png" /> Halte Kaliasin<br />\
    <img src="styles/legend/HalteKecamatanGenteng_4_17.png" /> Halte Kantor Dinas Pendidikan<br />\
    <img src="styles/legend/HalteKecamatanGenteng_4_18.png" /> Halte Kayoon 1A<br />\
    <img src="styles/legend/HalteKecamatanGenteng_4_19.png" /> Halte Kayoon 1B<br />\
    <img src="styles/legend/HalteKecamatanGenteng_4_20.png" /> Halte Kayoon 2A<br />\
    <img src="styles/legend/HalteKecamatanGenteng_4_21.png" /> Halte Kayoon 2B<br />\
    <img src="styles/legend/HalteKecamatanGenteng_4_22.png" /> Halte Ketabang Ngemplak<br />\
    <img src="styles/legend/HalteKecamatanGenteng_4_23.png" /> Halte MMPA SIOLA A<br />\
    <img src="styles/legend/HalteKecamatanGenteng_4_24.png" /> Halte Monkasel<br />\
    <img src="styles/legend/HalteKecamatanGenteng_4_25.png" /> Halte Monumen Sudirman<br />\
    <img src="styles/legend/HalteKecamatanGenteng_4_26.png" /> Halte MPP SIOLA B<br />\
    <img src="styles/legend/HalteKecamatanGenteng_4_27.png" /> Halte Ngemplak<br />\
    <img src="styles/legend/HalteKecamatanGenteng_4_28.png" /> Halte Pangsud<br />\
    <img src="styles/legend/HalteKecamatanGenteng_4_29.png" /> Halte Pemuda<br />\
    <img src="styles/legend/HalteKecamatanGenteng_4_30.png" /> Halte PMI<br />\
    <img src="styles/legend/HalteKecamatanGenteng_4_31.png" /> Halte Simpang Dukuh<br />\
    <img src="styles/legend/HalteKecamatanGenteng_4_32.png" /> Halte Sindoro<br />\
    <img src="styles/legend/HalteKecamatanGenteng_4_33.png" /> Halte SIOLA<br />\
    <img src="styles/legend/HalteKecamatanGenteng_4_34.png" /> Halte Slamet<br />\
    <img src="styles/legend/HalteKecamatanGenteng_4_35.png" /> Halte SMPN 3<br />\
    <img src="styles/legend/HalteKecamatanGenteng_4_36.png" /> Halte Sono Kembang<br />\
    <img src="styles/legend/HalteKecamatanGenteng_4_37.png" /> Halte Sono Kembang 2<br />\
    <img src="styles/legend/HalteKecamatanGenteng_4_38.png" /> Halte Taman Apsari<br />\
    <img src="styles/legend/HalteKecamatanGenteng_4_39.png" /> Halte Taman Prestasi<br />\
    <img src="styles/legend/HalteKecamatanGenteng_4_40.png" /> Halte Tunjungan<br />\
    <img src="styles/legend/HalteKecamatanGenteng_4_41.png" /> Halte Urip Sumoharjo 1<br />\
    <img src="styles/legend/HalteKecamatanGenteng_4_42.png" /> Halte Wuni<br />\
    <img src="styles/legend/HalteKecamatanGenteng_4_43.png" /> Halte Yos Sudarso<br />\
    <img src="styles/legend/HalteKecamatanGenteng_4_44.png" /> <br />' });

lyr_Positron_0.setVisible(true);lyr_kecamatan_genteng_ar_1.setVisible(true);lyr_Unionunion_2.setVisible(true);lyr_jalan_clean_3.setVisible(true);lyr_HalteKecamatanGenteng_4.setVisible(true);
var layersList = [lyr_Positron_0,lyr_kecamatan_genteng_ar_1,lyr_Unionunion_2,lyr_jalan_clean_3,lyr_HalteKecamatanGenteng_4];
lyr_kecamatan_genteng_ar_1.set('fieldAliases', {'full_id': 'full_id', 'Kecamatan': 'Kecamatan', 'Kelurahan': 'Kelurahan', 'Luas': 'Luas', });
lyr_Unionunion_2.set('fieldAliases', {'fid': 'fid', 'Nama_Halte': 'Nama_Halte', 'Keterangan': 'Keterangan', 'Sumber': 'Sumber', 'type': 'type', 'start': 'start', 'full_id': 'full_id', 'Kecamatan': 'Kecamatan', 'Kelurahan': 'Kelurahan', 'Luas Area': 'Luas Area', });
lyr_jalan_clean_3.set('fieldAliases', {'fid': 'fid', 'osm_id': 'osm_id', 'bridge': 'bridge', 'tunnel': 'tunnel', 'width': 'width', 'highway': 'highway', 'surface': 'surface', 'railway': 'railway', 'layer': 'layer', 'oneway': 'oneway', 'name': 'name', 'smoothness': 'smoothness', });
lyr_HalteKecamatanGenteng_4.set('fieldAliases', {'fid': 'fid', 'Nama_Halte': 'Nama_Halte', 'Keterangan': 'Keterangan', 'Sumber': 'Sumber', 'Informasi Halte__RUTE': 'Informasi Halte__RUTE', 'Informasi Halte__Destinasi': 'Informasi Halte__Destinasi', 'Foto': 'Foto', });
lyr_kecamatan_genteng_ar_1.set('fieldImages', {'full_id': 'TextEdit', 'Kecamatan': 'TextEdit', 'Kelurahan': 'TextEdit', 'Luas': '', });
lyr_Unionunion_2.set('fieldImages', {'fid': 'TextEdit', 'Nama_Halte': 'TextEdit', 'Keterangan': 'TextEdit', 'Sumber': 'TextEdit', 'type': 'TextEdit', 'start': 'TextEdit', 'full_id': 'TextEdit', 'Kecamatan': 'TextEdit', 'Kelurahan': 'TextEdit', 'Luas Area': '', });
lyr_jalan_clean_3.set('fieldImages', {'fid': '', 'osm_id': '', 'bridge': '', 'tunnel': '', 'width': '', 'highway': '', 'surface': '', 'railway': '', 'layer': '', 'oneway': '', 'name': '', 'smoothness': '', });
lyr_HalteKecamatanGenteng_4.set('fieldImages', {'fid': 'TextEdit', 'Nama_Halte': 'TextEdit', 'Keterangan': 'TextEdit', 'Sumber': 'TextEdit', 'Informasi Halte__RUTE': 'TextEdit', 'Informasi Halte__Destinasi': 'TextEdit', 'Foto': 'ExternalResource', });
lyr_kecamatan_genteng_ar_1.set('fieldLabels', {'full_id': 'no label', 'Kecamatan': 'no label', 'Kelurahan': 'inline label - always visible', 'Luas': 'no label', });
lyr_Unionunion_2.set('fieldLabels', {'fid': 'no label', 'Nama_Halte': 'no label', 'Keterangan': 'no label', 'Sumber': 'no label', 'type': 'no label', 'start': 'no label', 'full_id': 'no label', 'Kecamatan': 'no label', 'Kelurahan': 'no label', 'Luas Area': 'no label', });
lyr_jalan_clean_3.set('fieldLabels', {'fid': 'no label', 'osm_id': 'no label', 'bridge': 'no label', 'tunnel': 'no label', 'width': 'no label', 'highway': 'no label', 'surface': 'no label', 'railway': 'no label', 'layer': 'no label', 'oneway': 'no label', 'name': 'inline label - always visible', 'smoothness': 'no label', });
lyr_HalteKecamatanGenteng_4.set('fieldLabels', {'fid': 'hidden field', 'Nama_Halte': 'inline label - always visible', 'Keterangan': 'hidden field', 'Sumber': 'no label', 'Informasi Halte__RUTE': 'inline label - always visible', 'Informasi Halte__Destinasi': 'inline label - always visible', 'Foto': 'no label', });
lyr_HalteKecamatanGenteng_4.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});