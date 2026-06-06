var wms_layers = [];


        var lyr_Basemap_0 = new ol.layer.Tile({
            'title': 'Basemap',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '<a href="https://cartodb.com/basemaps/">Map tiles by CartoDB, under CC BY 3.0. Data by OpenStreetMap, under ODbL.</a>',
                url: 'https://a.basemaps.cartocdn.com/light_nolabels/{z}/{x}/{y}.png'
            })
        });
var format_BatasAdministrasiSurabaya_1 = new ol.format.GeoJSON();
var features_BatasAdministrasiSurabaya_1 = format_BatasAdministrasiSurabaya_1.readFeatures(json_BatasAdministrasiSurabaya_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_BatasAdministrasiSurabaya_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_BatasAdministrasiSurabaya_1.addFeatures(features_BatasAdministrasiSurabaya_1);
var lyr_BatasAdministrasiSurabaya_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_BatasAdministrasiSurabaya_1, 
                style: style_BatasAdministrasiSurabaya_1,
                popuplayertitle: 'Batas Administrasi Surabaya',
                interactive: false,
                title: '<img src="styles/legend/BatasAdministrasiSurabaya_1.png" /> Batas Administrasi Surabaya'
            });
var format_JaringanJalan_2 = new ol.format.GeoJSON();
var features_JaringanJalan_2 = format_JaringanJalan_2.readFeatures(json_JaringanJalan_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_JaringanJalan_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_JaringanJalan_2.addFeatures(features_JaringanJalan_2);
var lyr_JaringanJalan_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_JaringanJalan_2, 
                style: style_JaringanJalan_2,
                popuplayertitle: 'Jaringan Jalan',
                interactive: false,
                title: '<img src="styles/legend/JaringanJalan_2.png" /> Jaringan Jalan'
            });
var format_BatasAdministrasiKelurahan_3 = new ol.format.GeoJSON();
var features_BatasAdministrasiKelurahan_3 = format_BatasAdministrasiKelurahan_3.readFeatures(json_BatasAdministrasiKelurahan_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_BatasAdministrasiKelurahan_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_BatasAdministrasiKelurahan_3.addFeatures(features_BatasAdministrasiKelurahan_3);
var lyr_BatasAdministrasiKelurahan_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_BatasAdministrasiKelurahan_3, 
                style: style_BatasAdministrasiKelurahan_3,
                popuplayertitle: 'Batas Administrasi Kelurahan',
                interactive: true,
                title: '<img src="styles/legend/BatasAdministrasiKelurahan_3.png" /> Batas Administrasi Kelurahan'
            });
var format_GarisAliranPendudukPotensial_4 = new ol.format.GeoJSON();
var features_GarisAliranPendudukPotensial_4 = format_GarisAliranPendudukPotensial_4.readFeatures(json_GarisAliranPendudukPotensial_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_GarisAliranPendudukPotensial_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_GarisAliranPendudukPotensial_4.addFeatures(features_GarisAliranPendudukPotensial_4);
var lyr_GarisAliranPendudukPotensial_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_GarisAliranPendudukPotensial_4, 
                style: style_GarisAliranPendudukPotensial_4,
                popuplayertitle: 'Garis Aliran Penduduk Potensial',
                interactive: false,
    title: 'Garis Aliran Penduduk Potensial<br />\
    <img src="styles/legend/GarisAliranPendudukPotensial_4_0.png" /> RS Gigi dan Mulut FKG Universitas Airlangga<br />\
    <img src="styles/legend/GarisAliranPendudukPotensial_4_1.png" /> RS Gotong Royong<br />\
    <img src="styles/legend/GarisAliranPendudukPotensial_4_2.png" /> RS Husada Utama Surabaya<br />\
    <img src="styles/legend/GarisAliranPendudukPotensial_4_3.png" /> RS Ibu dan Anak Adi Guna<br />\
    <img src="styles/legend/GarisAliranPendudukPotensial_4_4.png" /> RS Ibu dan Anak Kendangsari Merr<br />\
    <img src="styles/legend/GarisAliranPendudukPotensial_4_5.png" /> RS Ibu dan Anak Pura Raharja<br />\
    <img src="styles/legend/GarisAliranPendudukPotensial_4_6.png" /> RS Ibu dan Anak Putri Surabaya<br />\
    <img src="styles/legend/GarisAliranPendudukPotensial_4_7.png" /> RS Jiwa Menur<br />\
    <img src="styles/legend/GarisAliranPendudukPotensial_4_8.png" /> RS Manyar Medical Centre<br />\
    <img src="styles/legend/GarisAliranPendudukPotensial_4_9.png" /> RS Mitra Keluarga Kenjeran<br />\
    <img src="styles/legend/GarisAliranPendudukPotensial_4_10.png" /> RS Premier Surabaya<br />\
    <img src="styles/legend/GarisAliranPendudukPotensial_4_11.png" /> RS Ubaya<br />\
    <img src="styles/legend/GarisAliranPendudukPotensial_4_12.png" /> RS Umum Daerah Dr. Soetomo<br />\
    <img src="styles/legend/GarisAliranPendudukPotensial_4_13.png" /> RS Umum Daerah Eka Candrarini<br />\
    <img src="styles/legend/GarisAliranPendudukPotensial_4_14.png" /> RS Umum Daerah Haji Provinsi Jawa Timur<br />\
    <img src="styles/legend/GarisAliranPendudukPotensial_4_15.png" /> RS Umum Royal Surabaya<br />\
    <img src="styles/legend/GarisAliranPendudukPotensial_4_16.png" /> RS Umum Siloam Hospitals Surabaya<br />\
    <img src="styles/legend/GarisAliranPendudukPotensial_4_17.png" /> RS Universitas Airlangga<br />\
    <img src="styles/legend/GarisAliranPendudukPotensial_4_18.png" /> Rumah Sakit Ibu dan Anak Kendangsari<br />\
    <img src="styles/legend/GarisAliranPendudukPotensial_4_19.png" /> Rumah Sakit Waron Hospital<br />' });
var format_RumahSakit_5 = new ol.format.GeoJSON();
var features_RumahSakit_5 = format_RumahSakit_5.readFeatures(json_RumahSakit_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_RumahSakit_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_RumahSakit_5.addFeatures(features_RumahSakit_5);
var lyr_RumahSakit_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_RumahSakit_5, 
                style: style_RumahSakit_5,
                popuplayertitle: 'Rumah Sakit',
                interactive: true,
                title: '<img src="styles/legend/RumahSakit_5.png" /> Rumah Sakit'
            });

lyr_Basemap_0.setVisible(true);lyr_BatasAdministrasiSurabaya_1.setVisible(true);lyr_JaringanJalan_2.setVisible(true);lyr_BatasAdministrasiKelurahan_3.setVisible(true);lyr_GarisAliranPendudukPotensial_4.setVisible(true);lyr_RumahSakit_5.setVisible(true);
var layersList = [lyr_Basemap_0,lyr_BatasAdministrasiSurabaya_1,lyr_JaringanJalan_2,lyr_BatasAdministrasiKelurahan_3,lyr_GarisAliranPendudukPotensial_4,lyr_RumahSakit_5];
lyr_BatasAdministrasiSurabaya_1.set('fieldAliases', {'fid': 'fid', 'KECAMATAN': 'KECAMATAN', 'DESA': 'DESA', 'SUMBER': 'SUMBER', });
lyr_JaringanJalan_2.set('fieldAliases', {'fid': 'fid', 'JENIS': 'JENIS', 'NAMA': 'NAMA', 'id': 'id', });
lyr_BatasAdministrasiKelurahan_3.set('fieldAliases', {'fid': 'fid', 'KECAMATAN': 'KECAMATAN', 'DESA': 'DESA', 'JML PENDUDUK': 'JML PENDUDUK', });
lyr_GarisAliranPendudukPotensial_4.set('fieldAliases', {'fid': 'fid', 'origin_id': 'origin_id', 'destination_id': 'destination_id', 'entry_cost': 'entry_cost', 'network_cost': 'network_cost', 'exit_cost': 'exit_cost', 'total_cost': 'total_cost', 'SKOR_ATAS': 'SKOR_ATAS', 'TOTAL_KELURAHAN': 'TOTAL_KELURAHAN', 'PROB_HUFF': 'PROB_HUFF', 'BEBAN_PASIEN': 'BEBAN_PASIEN', 'kelurahan_surabaya_timur_JML PENDUDUK': 'kelurahan_surabaya_timur_JML PENDUDUK', });
lyr_RumahSakit_5.set('fieldAliases', {'fid': 'fid', 'NAMA_RS': 'NAMA_RS', 'KAPASITAS': 'KAPASITAS', 'TIPE': 'TIPE', });
lyr_BatasAdministrasiSurabaya_1.set('fieldImages', {'fid': 'TextEdit', 'KECAMATAN': 'TextEdit', 'DESA': 'TextEdit', 'SUMBER': 'TextEdit', });
lyr_JaringanJalan_2.set('fieldImages', {'fid': 'TextEdit', 'JENIS': 'TextEdit', 'NAMA': 'TextEdit', 'id': 'Range', });
lyr_BatasAdministrasiKelurahan_3.set('fieldImages', {'fid': 'TextEdit', 'KECAMATAN': 'TextEdit', 'DESA': 'TextEdit', 'JML PENDUDUK': 'Range', });
lyr_GarisAliranPendudukPotensial_4.set('fieldImages', {'fid': 'TextEdit', 'origin_id': 'TextEdit', 'destination_id': 'TextEdit', 'entry_cost': 'TextEdit', 'network_cost': 'TextEdit', 'exit_cost': 'TextEdit', 'total_cost': 'TextEdit', 'SKOR_ATAS': 'TextEdit', 'TOTAL_KELURAHAN': 'TextEdit', 'PROB_HUFF': 'TextEdit', 'BEBAN_PASIEN': 'Range', 'kelurahan_surabaya_timur_JML PENDUDUK': 'Range', });
lyr_RumahSakit_5.set('fieldImages', {'fid': 'TextEdit', 'NAMA_RS': 'TextEdit', 'KAPASITAS': 'Range', 'TIPE': 'TextEdit', });
lyr_BatasAdministrasiSurabaya_1.set('fieldLabels', {'fid': 'no label', 'KECAMATAN': 'no label', 'DESA': 'no label', 'SUMBER': 'no label', });
lyr_JaringanJalan_2.set('fieldLabels', {'fid': 'no label', 'JENIS': 'no label', 'NAMA': 'no label', 'id': 'no label', });
lyr_BatasAdministrasiKelurahan_3.set('fieldLabels', {'fid': 'hidden field', 'KECAMATAN': 'inline label - visible with data', 'DESA': 'inline label - visible with data', 'JML PENDUDUK': 'inline label - visible with data', });
lyr_GarisAliranPendudukPotensial_4.set('fieldLabels', {'fid': 'hidden field', 'origin_id': 'hidden field', 'destination_id': 'no label', 'entry_cost': 'no label', 'network_cost': 'no label', 'exit_cost': 'no label', 'total_cost': 'no label', 'SKOR_ATAS': 'no label', 'TOTAL_KELURAHAN': 'no label', 'PROB_HUFF': 'no label', 'BEBAN_PASIEN': 'header label - always visible', 'kelurahan_surabaya_timur_JML PENDUDUK': 'no label', });
lyr_RumahSakit_5.set('fieldLabels', {'fid': 'hidden field', 'NAMA_RS': 'inline label - visible with data', 'KAPASITAS': 'inline label - visible with data', 'TIPE': 'inline label - visible with data', });
lyr_RumahSakit_5.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});