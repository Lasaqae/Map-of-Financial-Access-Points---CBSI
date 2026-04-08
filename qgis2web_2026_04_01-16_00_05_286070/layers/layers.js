ol.proj.proj4.register(proj4);
//ol.proj.get("EPSG:3857").setExtent([17803642.508293, -1058011.742740, 17813525.943446, -1052931.077115]);
var wms_layers = [];


        var lyr_OpenTopoMap_0 = new ol.layer.Tile({
            'title': 'OpenTopoMap',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '&nbsp;&middot; <a href="https://www.openstreetmap.org/copyright">Kartendaten: © OpenStreetMap-Mitwirkende, SRTM | Kartendarstellung: © OpenTopoMap (CC-BY-SA)</a>',
                url: 'https://a.tile.opentopomap.org/{z}/{x}/{y}.png'
            })
        });

        var lyr_GoogleSatelite_1 = new ol.layer.Tile({
            'title': 'Google Satelite',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'http://www.google.cn/maps/vt?lyrs=s@1...{x}&y={y}&z={z}'
            })
        });

        var lyr_OpenStreetMap_2 = new ol.layer.Tile({
            'title': 'OpenStreetMap',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });

        var lyr_OpenTopoMap_3 = new ol.layer.Tile({
            'title': 'Open Topo Map',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://tile.opentopomap.org/{z}/{x}/{y}.png'
            })
        });

        var lyr_BingAerialMap_4 = new ol.layer.Tile({
            'title': 'Bing Aerial Map',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'http://ecn.t3.tiles.virtualearth.net/tiles/a{q}.jpeg?g=1'
            })
        });

        var lyr_GoogleSateliteHybrid_5 = new ol.layer.Tile({
            'title': 'Google Satelite Hybrid',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://mt1.google.com/vt/lyrs=y&x={x}&y={y}&z={z}'
            })
        });
var format_SolomonPostOfficeBranchChoisuel_6 = new ol.format.GeoJSON();
var features_SolomonPostOfficeBranchChoisuel_6 = format_SolomonPostOfficeBranchChoisuel_6.readFeatures(json_SolomonPostOfficeBranchChoisuel_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_SolomonPostOfficeBranchChoisuel_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_SolomonPostOfficeBranchChoisuel_6.addFeatures(features_SolomonPostOfficeBranchChoisuel_6);
var lyr_SolomonPostOfficeBranchChoisuel_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_SolomonPostOfficeBranchChoisuel_6, 
                style: style_SolomonPostOfficeBranchChoisuel_6,
                popuplayertitle: 'Solomon Post Office Branch Choisuel ',
                interactive: true,
                title: '<img src="styles/legend/SolomonPostOfficeBranchChoisuel_6.png" /> Solomon Post Office Branch Choisuel '
            });
var format_AelanDigital_7 = new ol.format.GeoJSON();
var features_AelanDigital_7 = format_AelanDigital_7.readFeatures(json_AelanDigital_7, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_AelanDigital_7 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_AelanDigital_7.addFeatures(features_AelanDigital_7);
var lyr_AelanDigital_7 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_AelanDigital_7, 
                style: style_AelanDigital_7,
                popuplayertitle: 'Aelan Digital',
                interactive: true,
                title: '<img src="styles/legend/AelanDigital_7.png" /> Aelan Digital'
            });
var format_EziPeiGizo_8 = new ol.format.GeoJSON();
var features_EziPeiGizo_8 = format_EziPeiGizo_8.readFeatures(json_EziPeiGizo_8, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_EziPeiGizo_8 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_EziPeiGizo_8.addFeatures(features_EziPeiGizo_8);
var lyr_EziPeiGizo_8 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_EziPeiGizo_8, 
                style: style_EziPeiGizo_8,
                popuplayertitle: 'Ezi Pei Gizo',
                interactive: true,
                title: '<img src="styles/legend/EziPeiGizo_8.png" /> Ezi Pei Gizo'
            });
var format_EziPeiMalaita_9 = new ol.format.GeoJSON();
var features_EziPeiMalaita_9 = format_EziPeiMalaita_9.readFeatures(json_EziPeiMalaita_9, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_EziPeiMalaita_9 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_EziPeiMalaita_9.addFeatures(features_EziPeiMalaita_9);
var lyr_EziPeiMalaita_9 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_EziPeiMalaita_9, 
                style: style_EziPeiMalaita_9,
                popuplayertitle: 'Ezi Pei Malaita',
                interactive: true,
                title: '<img src="styles/legend/EziPeiMalaita_9.png" /> Ezi Pei Malaita'
            });
var format_BredBankHoniara_10 = new ol.format.GeoJSON();
var features_BredBankHoniara_10 = format_BredBankHoniara_10.readFeatures(json_BredBankHoniara_10, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_BredBankHoniara_10 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_BredBankHoniara_10.addFeatures(features_BredBankHoniara_10);
var lyr_BredBankHoniara_10 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_BredBankHoniara_10, 
                style: style_BredBankHoniara_10,
                popuplayertitle: 'BredBank Honiara',
                interactive: true,
                title: '<img src="styles/legend/BredBankHoniara_10.png" /> BredBank Honiara'
            });
var format_ANZGizo_11 = new ol.format.GeoJSON();
var features_ANZGizo_11 = format_ANZGizo_11.readFeatures(json_ANZGizo_11, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_ANZGizo_11 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_ANZGizo_11.addFeatures(features_ANZGizo_11);
var lyr_ANZGizo_11 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_ANZGizo_11, 
                style: style_ANZGizo_11,
                popuplayertitle: 'ANZ Gizo',
                interactive: true,
                title: '<img src="styles/legend/ANZGizo_11.png" /> ANZ Gizo'
            });
var format_ANZMunda_12 = new ol.format.GeoJSON();
var features_ANZMunda_12 = format_ANZMunda_12.readFeatures(json_ANZMunda_12, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_ANZMunda_12 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_ANZMunda_12.addFeatures(features_ANZMunda_12);
var lyr_ANZMunda_12 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_ANZMunda_12, 
                style: style_ANZMunda_12,
                popuplayertitle: 'ANZ Munda',
                interactive: true,
                title: '<img src="styles/legend/ANZMunda_12.png" /> ANZ Munda'
            });
var format_ANZHoniara_13 = new ol.format.GeoJSON();
var features_ANZHoniara_13 = format_ANZHoniara_13.readFeatures(json_ANZHoniara_13, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_ANZHoniara_13 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_ANZHoniara_13.addFeatures(features_ANZHoniara_13);
var lyr_ANZHoniara_13 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_ANZHoniara_13, 
                style: style_ANZHoniara_13,
                popuplayertitle: 'ANZ Honiara',
                interactive: true,
                title: '<img src="styles/legend/ANZHoniara_13.png" /> ANZ Honiara'
            });
var format_BankofSouthPacificGizo_14 = new ol.format.GeoJSON();
var features_BankofSouthPacificGizo_14 = format_BankofSouthPacificGizo_14.readFeatures(json_BankofSouthPacificGizo_14, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_BankofSouthPacificGizo_14 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_BankofSouthPacificGizo_14.addFeatures(features_BankofSouthPacificGizo_14);
var lyr_BankofSouthPacificGizo_14 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_BankofSouthPacificGizo_14, 
                style: style_BankofSouthPacificGizo_14,
                popuplayertitle: 'Bank of South Pacific Gizo',
                interactive: true,
                title: '<img src="styles/legend/BankofSouthPacificGizo_14.png" /> Bank of South Pacific Gizo'
            });
var format_BankofSouthPacificMunda_15 = new ol.format.GeoJSON();
var features_BankofSouthPacificMunda_15 = format_BankofSouthPacificMunda_15.readFeatures(json_BankofSouthPacificMunda_15, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_BankofSouthPacificMunda_15 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_BankofSouthPacificMunda_15.addFeatures(features_BankofSouthPacificMunda_15);
var lyr_BankofSouthPacificMunda_15 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_BankofSouthPacificMunda_15, 
                style: style_BankofSouthPacificMunda_15,
                popuplayertitle: 'Bank of South Pacific Munda',
                interactive: true,
                title: '<img src="styles/legend/BankofSouthPacificMunda_15.png" /> Bank of South Pacific Munda'
            });
var format_BankofSouthPacificChoisuel_16 = new ol.format.GeoJSON();
var features_BankofSouthPacificChoisuel_16 = format_BankofSouthPacificChoisuel_16.readFeatures(json_BankofSouthPacificChoisuel_16, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_BankofSouthPacificChoisuel_16 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_BankofSouthPacificChoisuel_16.addFeatures(features_BankofSouthPacificChoisuel_16);
var lyr_BankofSouthPacificChoisuel_16 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_BankofSouthPacificChoisuel_16, 
                style: style_BankofSouthPacificChoisuel_16,
                popuplayertitle: 'Bank of South Pacific Choisuel ',
                interactive: true,
                title: '<img src="styles/legend/BankofSouthPacificChoisuel_16.png" /> Bank of South Pacific Choisuel '
            });
var format_BankofSouthPacificMalaita_17 = new ol.format.GeoJSON();
var features_BankofSouthPacificMalaita_17 = format_BankofSouthPacificMalaita_17.readFeatures(json_BankofSouthPacificMalaita_17, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_BankofSouthPacificMalaita_17 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_BankofSouthPacificMalaita_17.addFeatures(features_BankofSouthPacificMalaita_17);
var lyr_BankofSouthPacificMalaita_17 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_BankofSouthPacificMalaita_17, 
                style: style_BankofSouthPacificMalaita_17,
                popuplayertitle: 'Bank of South Pacific Malaita',
                interactive: true,
                title: '<img src="styles/legend/BankofSouthPacificMalaita_17.png" /> Bank of South Pacific Malaita'
            });
var format_BankofSouthPacificHoniara_18 = new ol.format.GeoJSON();
var features_BankofSouthPacificHoniara_18 = format_BankofSouthPacificHoniara_18.readFeatures(json_BankofSouthPacificHoniara_18, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_BankofSouthPacificHoniara_18 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_BankofSouthPacificHoniara_18.addFeatures(features_BankofSouthPacificHoniara_18);
var lyr_BankofSouthPacificHoniara_18 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_BankofSouthPacificHoniara_18, 
                style: style_BankofSouthPacificHoniara_18,
                popuplayertitle: 'Bank of South Pacific Honiara',
                interactive: true,
                title: '<img src="styles/legend/BankofSouthPacificHoniara_18.png" /> Bank of South Pacific Honiara'
            });
var format_MSelenChoisuel_19 = new ol.format.GeoJSON();
var features_MSelenChoisuel_19 = format_MSelenChoisuel_19.readFeatures(json_MSelenChoisuel_19, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_MSelenChoisuel_19 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_MSelenChoisuel_19.addFeatures(features_MSelenChoisuel_19);
var lyr_MSelenChoisuel_19 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_MSelenChoisuel_19, 
                style: style_MSelenChoisuel_19,
                popuplayertitle: 'M-Selen Choisuel ',
                interactive: true,
                title: '<img src="styles/legend/MSelenChoisuel_19.png" /> M-Selen Choisuel '
            });
var format_MSelenGizo_20 = new ol.format.GeoJSON();
var features_MSelenGizo_20 = format_MSelenGizo_20.readFeatures(json_MSelenGizo_20, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_MSelenGizo_20 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_MSelenGizo_20.addFeatures(features_MSelenGizo_20);
var lyr_MSelenGizo_20 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_MSelenGizo_20, 
                style: style_MSelenGizo_20,
                popuplayertitle: 'M-Selen Gizo',
                interactive: true,
                title: '<img src="styles/legend/MSelenGizo_20.png" /> M-Selen Gizo'
            });
var format_MSelenRenbel_21 = new ol.format.GeoJSON();
var features_MSelenRenbel_21 = format_MSelenRenbel_21.readFeatures(json_MSelenRenbel_21, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_MSelenRenbel_21 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_MSelenRenbel_21.addFeatures(features_MSelenRenbel_21);
var lyr_MSelenRenbel_21 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_MSelenRenbel_21, 
                style: style_MSelenRenbel_21,
                popuplayertitle: 'M-Selen Renbel',
                interactive: true,
                title: '<img src="styles/legend/MSelenRenbel_21.png" /> M-Selen Renbel'
            });
var format_MSelenMalaita_22 = new ol.format.GeoJSON();
var features_MSelenMalaita_22 = format_MSelenMalaita_22.readFeatures(json_MSelenMalaita_22, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_MSelenMalaita_22 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_MSelenMalaita_22.addFeatures(features_MSelenMalaita_22);
var lyr_MSelenMalaita_22 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_MSelenMalaita_22, 
                style: style_MSelenMalaita_22,
                popuplayertitle: 'M-Selen Malaita',
                interactive: true,
                title: '<img src="styles/legend/MSelenMalaita_22.png" /> M-Selen Malaita'
            });
var format_MSelenMalaita_23 = new ol.format.GeoJSON();
var features_MSelenMalaita_23 = format_MSelenMalaita_23.readFeatures(json_MSelenMalaita_23, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_MSelenMalaita_23 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_MSelenMalaita_23.addFeatures(features_MSelenMalaita_23);
var lyr_MSelenMalaita_23 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_MSelenMalaita_23, 
                style: style_MSelenMalaita_23,
                popuplayertitle: 'M-Selen Malaita',
                interactive: true,
                title: '<img src="styles/legend/MSelenMalaita_23.png" /> M-Selen Malaita'
            });
var format_MSelenNoro_24 = new ol.format.GeoJSON();
var features_MSelenNoro_24 = format_MSelenNoro_24.readFeatures(json_MSelenNoro_24, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_MSelenNoro_24 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_MSelenNoro_24.addFeatures(features_MSelenNoro_24);
var lyr_MSelenNoro_24 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_MSelenNoro_24, 
                style: style_MSelenNoro_24,
                popuplayertitle: 'M-Selen Noro',
                interactive: true,
                title: '<img src="styles/legend/MSelenNoro_24.png" /> M-Selen Noro'
            });
var format_MSelenMunda_25 = new ol.format.GeoJSON();
var features_MSelenMunda_25 = format_MSelenMunda_25.readFeatures(json_MSelenMunda_25, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_MSelenMunda_25 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_MSelenMunda_25.addFeatures(features_MSelenMunda_25);
var lyr_MSelenMunda_25 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_MSelenMunda_25, 
                style: style_MSelenMunda_25,
                popuplayertitle: 'M-Selen Munda',
                interactive: true,
                title: '<img src="styles/legend/MSelenMunda_25.png" /> M-Selen Munda'
            });
var format_MSelenHoniara_26 = new ol.format.GeoJSON();
var features_MSelenHoniara_26 = format_MSelenHoniara_26.readFeatures(json_MSelenHoniara_26, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_MSelenHoniara_26 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_MSelenHoniara_26.addFeatures(features_MSelenHoniara_26);
var lyr_MSelenHoniara_26 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_MSelenHoniara_26, 
                style: style_MSelenHoniara_26,
                popuplayertitle: 'M-Selen Honiara',
                interactive: true,
                title: '<img src="styles/legend/MSelenHoniara_26.png" /> M-Selen Honiara'
            });

lyr_OpenTopoMap_0.setVisible(true);lyr_GoogleSatelite_1.setVisible(true);lyr_OpenStreetMap_2.setVisible(true);lyr_OpenTopoMap_3.setVisible(true);lyr_BingAerialMap_4.setVisible(true);lyr_GoogleSateliteHybrid_5.setVisible(true);lyr_SolomonPostOfficeBranchChoisuel_6.setVisible(true);lyr_AelanDigital_7.setVisible(true);lyr_EziPeiGizo_8.setVisible(true);lyr_EziPeiMalaita_9.setVisible(true);lyr_BredBankHoniara_10.setVisible(true);lyr_ANZGizo_11.setVisible(true);lyr_ANZMunda_12.setVisible(true);lyr_ANZHoniara_13.setVisible(true);lyr_BankofSouthPacificGizo_14.setVisible(true);lyr_BankofSouthPacificMunda_15.setVisible(true);lyr_BankofSouthPacificChoisuel_16.setVisible(true);lyr_BankofSouthPacificMalaita_17.setVisible(true);lyr_BankofSouthPacificHoniara_18.setVisible(true);lyr_MSelenChoisuel_19.setVisible(true);lyr_MSelenGizo_20.setVisible(true);lyr_MSelenRenbel_21.setVisible(true);lyr_MSelenMalaita_22.setVisible(true);lyr_MSelenMalaita_23.setVisible(true);lyr_MSelenNoro_24.setVisible(true);lyr_MSelenMunda_25.setVisible(true);lyr_MSelenHoniara_26.setVisible(true);
var layersList = [lyr_OpenTopoMap_0,lyr_GoogleSatelite_1,lyr_OpenStreetMap_2,lyr_OpenTopoMap_3,lyr_BingAerialMap_4,lyr_GoogleSateliteHybrid_5,lyr_SolomonPostOfficeBranchChoisuel_6,lyr_AelanDigital_7,lyr_EziPeiGizo_8,lyr_EziPeiMalaita_9,lyr_BredBankHoniara_10,lyr_ANZGizo_11,lyr_ANZMunda_12,lyr_ANZHoniara_13,lyr_BankofSouthPacificGizo_14,lyr_BankofSouthPacificMunda_15,lyr_BankofSouthPacificChoisuel_16,lyr_BankofSouthPacificMalaita_17,lyr_BankofSouthPacificHoniara_18,lyr_MSelenChoisuel_19,lyr_MSelenGizo_20,lyr_MSelenRenbel_21,lyr_MSelenMalaita_22,lyr_MSelenMalaita_23,lyr_MSelenNoro_24,lyr_MSelenMunda_25,lyr_MSelenHoniara_26];
lyr_SolomonPostOfficeBranchChoisuel_6.set('fieldAliases', {'fid': 'fid', 'NAME': 'NAME', 'Access type': 'Access type', 'Location': 'Location', 'Province': 'Province', 'Latitude': 'Latitude', 'Longitude': 'Longitude', });
lyr_AelanDigital_7.set('fieldAliases', {'fid': 'fid', 'Name': 'Name', 'Status': 'Status', 'Location': 'Location', 'Latitude': 'Latitude', 'Longitude': 'Longitude', });
lyr_EziPeiGizo_8.set('fieldAliases', {'fid': 'fid', 'Agent Name': 'Agent Name', 'Location': 'Location', 'Latitude': 'Latitude', 'Longitude': 'Longitude', });
lyr_EziPeiMalaita_9.set('fieldAliases', {'fid': 'fid', 'Name': 'Name', 'Access type': 'Access type', 'Location': 'Location', 'Province': 'Province', 'Latitude': 'Latitude', 'Longitude': 'Longitude', });
lyr_BredBankHoniara_10.set('fieldAliases', {'fid': 'fid', 'PROVINCES': 'PROVINCES', 'Bred    BRANCHES': 'Bred    BRANCHES', 'Type of Branche': 'Type of Branche', 'STREET ADDRESS & CITY': 'STREET ADDRESS & CITY', 'LATITUDE': 'LATITUDE', 'LONGITUDE': 'LONGITUDE', });
lyr_ANZGizo_11.set('fieldAliases', {'fid': 'fid', 'Merchant Name': 'Merchant Name', 'Location': 'Location', 'Physical Sreet Address - Location': 'Physical Sreet Address - Location', 'Latitude': 'Latitude', 'Longitude': 'Longitude', });
lyr_ANZMunda_12.set('fieldAliases', {'fid': 'fid', 'Merchant Name': 'Merchant Name', 'Location': 'Location', 'Physical Sreet Address - Location': 'Physical Sreet Address - Location', 'Latitude': 'Latitude', 'Longitude': 'Longitude', });
lyr_ANZHoniara_13.set('fieldAliases', {'fid': 'fid', 'ANZ   BRANCHES': 'ANZ   BRANCHES', 'TYPE OF BRANCHE': 'TYPE OF BRANCHE', 'STREET ADDRESS & CITY': 'STREET ADDRESS & CITY', 'Latitude': 'Latitude', 'Longitude': 'Longitude', });
lyr_BankofSouthPacificGizo_14.set('fieldAliases', {'fid': 'fid', 'BSP BRANCHES': 'BSP BRANCHES', 'STREET ADDRESS & CITY': 'STREET ADDRESS & CITY', 'Latitude': 'Latitude', 'Longitude': 'Longitude', });
lyr_BankofSouthPacificMunda_15.set('fieldAliases', {'fid': 'fid', 'BSP BRANCHES': 'BSP BRANCHES', 'STREET ADDRESS & CITY': 'STREET ADDRESS & CITY', 'field_3': 'field_3', 'Latitude': 'Latitude', 'Longitude': 'Longitude', });
lyr_BankofSouthPacificChoisuel_16.set('fieldAliases', {'fid': 'fid', 'NAME': 'NAME', 'Access type': 'Access type', 'Location': 'Location', 'Province': 'Province', 'Latitude': 'Latitude', 'Longitude': 'Longitude', });
lyr_BankofSouthPacificMalaita_17.set('fieldAliases', {'fid': 'fid', 'Name': 'Name', 'Access type': 'Access type', 'Location': 'Location', 'Province': 'Province', 'Latitude': 'Latitude', 'Longitude': 'Longitude', });
lyr_BankofSouthPacificHoniara_18.set('fieldAliases', {'fid': 'fid', 'BSP BRANCHES': 'BSP BRANCHES', 'STREET ADDRESS & CITY': 'STREET ADDRESS & CITY', 'TYPE OF BRANCHE': 'TYPE OF BRANCHE', 'LATITUDE': 'LATITUDE', 'LONGITUDE': 'LONGITUDE', });
lyr_MSelenChoisuel_19.set('fieldAliases', {'fid': 'fid', 'Name': 'Name', 'Access type': 'Access type', 'Location': 'Location', 'Province': 'Province', 'Latitude': 'Latitude', 'Longitude': 'Longitude', });
lyr_MSelenGizo_20.set('fieldAliases', {'fid': 'fid', 'Agent Type': 'Agent Type', 'Agent Business Name': 'Agent Business Name', 'Physical Address': 'Physical Address', 'Latitude': 'Latitude', 'Longitude': 'Longitude', });
lyr_MSelenRenbel_21.set('fieldAliases', {'fid': 'fid', 'NAME': 'NAME', 'Access type': 'Access type', 'Location': 'Location', 'Province': 'Province', 'Latitude': 'Latitude', 'Longitude': 'Longitude', });
lyr_MSelenMalaita_22.set('fieldAliases', {'fid': 'fid', 'Name': 'Name', 'Access type': 'Access type', 'Location': 'Location', 'Province': 'Province', 'Latitude': 'Latitude', 'Longitude': 'Longitude', });
lyr_MSelenMalaita_23.set('fieldAliases', {'fid': 'fid', 'Name': 'Name', 'Access type': 'Access type', 'Location': 'Location', 'Province': 'Province', 'Latitude': 'Latitude', 'Longitude': 'Longitude', });
lyr_MSelenNoro_24.set('fieldAliases', {'fid': 'fid', 'Agent Type': 'Agent Type', 'Agent Business Name': 'Agent Business Name', 'Physical Address': 'Physical Address', 'Latitude': 'Latitude', 'Longitude': 'Longitude', });
lyr_MSelenMunda_25.set('fieldAliases', {'fid': 'fid', 'Agent Type': 'Agent Type', 'Agent Business Name': 'Agent Business Name', 'Physical Address': 'Physical Address', 'Latitude': 'Latitude', 'Longitude': 'Longitude', });
lyr_MSelenHoniara_26.set('fieldAliases', {'fid': 'fid', 'Agent Type': 'Agent Type', 'Agent Business Name': 'Agent Business Name', 'Physical Address': 'Physical Address', 'Latitude': 'Latitude', 'Longitude': 'Longitude', });
lyr_SolomonPostOfficeBranchChoisuel_6.set('fieldImages', {'fid': '', 'NAME': 'TextEdit', 'Access type': 'TextEdit', 'Location': 'TextEdit', 'Province': 'TextEdit', 'Latitude': 'TextEdit', 'Longitude': 'TextEdit', });
lyr_AelanDigital_7.set('fieldImages', {'fid': '', 'Name': 'TextEdit', 'Status': 'TextEdit', 'Location': 'TextEdit', 'Latitude': 'TextEdit', 'Longitude': 'TextEdit', });
lyr_EziPeiGizo_8.set('fieldImages', {'fid': '', 'Agent Name': 'TextEdit', 'Location': 'TextEdit', 'Latitude': 'TextEdit', 'Longitude': 'TextEdit', });
lyr_EziPeiMalaita_9.set('fieldImages', {'fid': '', 'Name': 'TextEdit', 'Access type': 'TextEdit', 'Location': 'TextEdit', 'Province': 'TextEdit', 'Latitude': 'TextEdit', 'Longitude': 'TextEdit', });
lyr_BredBankHoniara_10.set('fieldImages', {'fid': '', 'PROVINCES': 'TextEdit', 'Bred    BRANCHES': 'TextEdit', 'Type of Branche': 'TextEdit', 'STREET ADDRESS & CITY': 'TextEdit', 'LATITUDE': 'TextEdit', 'LONGITUDE': 'TextEdit', });
lyr_ANZGizo_11.set('fieldImages', {'fid': '', 'Merchant Name': 'TextEdit', 'Location': 'TextEdit', 'Physical Sreet Address - Location': 'TextEdit', 'Latitude': 'TextEdit', 'Longitude': 'TextEdit', });
lyr_ANZMunda_12.set('fieldImages', {'fid': '', 'Merchant Name': 'TextEdit', 'Location': 'TextEdit', 'Physical Sreet Address - Location': 'TextEdit', 'Latitude': 'TextEdit', 'Longitude': 'TextEdit', });
lyr_ANZHoniara_13.set('fieldImages', {'fid': '', 'ANZ   BRANCHES': 'TextEdit', 'TYPE OF BRANCHE': 'TextEdit', 'STREET ADDRESS & CITY': 'TextEdit', 'Latitude': 'TextEdit', 'Longitude': 'TextEdit', });
lyr_BankofSouthPacificGizo_14.set('fieldImages', {'fid': '', 'BSP BRANCHES': 'TextEdit', 'STREET ADDRESS & CITY': 'TextEdit', 'Latitude': 'TextEdit', 'Longitude': 'TextEdit', });
lyr_BankofSouthPacificMunda_15.set('fieldImages', {'fid': '', 'BSP BRANCHES': 'TextEdit', 'STREET ADDRESS & CITY': 'TextEdit', 'field_3': 'TextEdit', 'Latitude': 'TextEdit', 'Longitude': 'TextEdit', });
lyr_BankofSouthPacificChoisuel_16.set('fieldImages', {'fid': '', 'NAME': 'TextEdit', 'Access type': 'TextEdit', 'Location': 'TextEdit', 'Province': 'TextEdit', 'Latitude': 'TextEdit', 'Longitude': 'TextEdit', });
lyr_BankofSouthPacificMalaita_17.set('fieldImages', {'fid': '', 'Name': 'TextEdit', 'Access type': 'TextEdit', 'Location': 'TextEdit', 'Province': 'TextEdit', 'Latitude': 'TextEdit', 'Longitude': 'TextEdit', });
lyr_BankofSouthPacificHoniara_18.set('fieldImages', {'fid': '', 'BSP BRANCHES': 'TextEdit', 'STREET ADDRESS & CITY': 'TextEdit', 'TYPE OF BRANCHE': 'TextEdit', 'LATITUDE': 'TextEdit', 'LONGITUDE': 'TextEdit', });
lyr_MSelenChoisuel_19.set('fieldImages', {'fid': '', 'Name': 'TextEdit', 'Access type': 'TextEdit', 'Location': 'TextEdit', 'Province': 'TextEdit', 'Latitude': 'TextEdit', 'Longitude': 'TextEdit', });
lyr_MSelenGizo_20.set('fieldImages', {'fid': '', 'Agent Type': 'TextEdit', 'Agent Business Name': 'TextEdit', 'Physical Address': 'TextEdit', 'Latitude': 'TextEdit', 'Longitude': 'TextEdit', });
lyr_MSelenRenbel_21.set('fieldImages', {'fid': '', 'NAME': 'TextEdit', 'Access type': 'TextEdit', 'Location': 'TextEdit', 'Province': 'TextEdit', 'Latitude': 'TextEdit', 'Longitude': 'TextEdit', });
lyr_MSelenMalaita_22.set('fieldImages', {'fid': '', 'Name': 'TextEdit', 'Access type': 'TextEdit', 'Location': 'TextEdit', 'Province': 'TextEdit', 'Latitude': 'TextEdit', 'Longitude': 'TextEdit', });
lyr_MSelenMalaita_23.set('fieldImages', {'fid': '', 'Name': '', 'Access type': '', 'Location': '', 'Province': '', 'Latitude': '', 'Longitude': '', });
lyr_MSelenNoro_24.set('fieldImages', {'fid': '', 'Agent Type': 'TextEdit', 'Agent Business Name': 'TextEdit', 'Physical Address': 'TextEdit', 'Latitude': 'TextEdit', 'Longitude': 'TextEdit', });
lyr_MSelenMunda_25.set('fieldImages', {'fid': '', 'Agent Type': 'TextEdit', 'Agent Business Name': 'TextEdit', 'Physical Address': 'TextEdit', 'Latitude': 'TextEdit', 'Longitude': 'TextEdit', });
lyr_MSelenHoniara_26.set('fieldImages', {'fid': '', 'Agent Type': 'TextEdit', 'Agent Business Name': 'TextEdit', 'Physical Address': 'TextEdit', 'Latitude': 'TextEdit', 'Longitude': 'TextEdit', });
lyr_SolomonPostOfficeBranchChoisuel_6.set('fieldLabels', {'fid': 'inline label - always visible', 'NAME': 'inline label - always visible', 'Access type': 'inline label - always visible', 'Location': 'inline label - always visible', 'Province': 'inline label - always visible', 'Latitude': 'inline label - always visible', 'Longitude': 'inline label - always visible', });
lyr_AelanDigital_7.set('fieldLabels', {'fid': 'inline label - always visible', 'Name': 'inline label - always visible', 'Status': 'inline label - always visible', 'Location': 'inline label - always visible', 'Latitude': 'inline label - always visible', 'Longitude': 'inline label - always visible', });
lyr_EziPeiGizo_8.set('fieldLabels', {'fid': 'inline label - always visible', 'Agent Name': 'inline label - always visible', 'Location': 'inline label - always visible', 'Latitude': 'inline label - always visible', 'Longitude': 'inline label - always visible', });
lyr_EziPeiMalaita_9.set('fieldLabels', {'fid': 'inline label - always visible', 'Name': 'inline label - always visible', 'Access type': 'inline label - always visible', 'Location': 'inline label - always visible', 'Province': 'inline label - always visible', 'Latitude': 'inline label - always visible', 'Longitude': 'inline label - always visible', });
lyr_BredBankHoniara_10.set('fieldLabels', {'fid': 'inline label - always visible', 'PROVINCES': 'inline label - always visible', 'Bred    BRANCHES': 'inline label - always visible', 'Type of Branche': 'inline label - always visible', 'STREET ADDRESS & CITY': 'inline label - always visible', 'LATITUDE': 'inline label - always visible', 'LONGITUDE': 'inline label - always visible', });
lyr_ANZGizo_11.set('fieldLabels', {'fid': 'inline label - always visible', 'Merchant Name': 'inline label - always visible', 'Location': 'inline label - always visible', 'Physical Sreet Address - Location': 'inline label - always visible', 'Latitude': 'inline label - always visible', 'Longitude': 'inline label - always visible', });
lyr_ANZMunda_12.set('fieldLabels', {'fid': 'inline label - always visible', 'Merchant Name': 'inline label - always visible', 'Location': 'inline label - always visible', 'Physical Sreet Address - Location': 'inline label - always visible', 'Latitude': 'inline label - always visible', 'Longitude': 'inline label - always visible', });
lyr_ANZHoniara_13.set('fieldLabels', {'fid': 'inline label - always visible', 'ANZ   BRANCHES': 'inline label - always visible', 'TYPE OF BRANCHE': 'inline label - always visible', 'STREET ADDRESS & CITY': 'inline label - always visible', 'Latitude': 'inline label - always visible', 'Longitude': 'inline label - always visible', });
lyr_BankofSouthPacificGizo_14.set('fieldLabels', {'fid': 'inline label - always visible', 'BSP BRANCHES': 'inline label - always visible', 'STREET ADDRESS & CITY': 'inline label - always visible', 'Latitude': 'inline label - always visible', 'Longitude': 'inline label - always visible', });
lyr_BankofSouthPacificMunda_15.set('fieldLabels', {'fid': 'inline label - always visible', 'BSP BRANCHES': 'inline label - always visible', 'STREET ADDRESS & CITY': 'inline label - always visible', 'field_3': 'inline label - always visible', 'Latitude': 'inline label - always visible', 'Longitude': 'inline label - always visible', });
lyr_BankofSouthPacificChoisuel_16.set('fieldLabels', {'fid': 'inline label - always visible', 'NAME': 'inline label - always visible', 'Access type': 'inline label - always visible', 'Location': 'inline label - always visible', 'Province': 'inline label - always visible', 'Latitude': 'inline label - always visible', 'Longitude': 'inline label - always visible', });
lyr_BankofSouthPacificMalaita_17.set('fieldLabels', {'fid': 'inline label - always visible', 'Name': 'inline label - always visible', 'Access type': 'inline label - always visible', 'Location': 'inline label - always visible', 'Province': 'inline label - always visible', 'Latitude': 'inline label - always visible', 'Longitude': 'inline label - always visible', });
lyr_BankofSouthPacificHoniara_18.set('fieldLabels', {'fid': 'inline label - always visible', 'BSP BRANCHES': 'inline label - always visible', 'STREET ADDRESS & CITY': 'inline label - always visible', 'TYPE OF BRANCHE': 'inline label - always visible', 'LATITUDE': 'inline label - always visible', 'LONGITUDE': 'inline label - always visible', });
lyr_MSelenChoisuel_19.set('fieldLabels', {'fid': 'inline label - always visible', 'Name': 'inline label - always visible', 'Access type': 'inline label - always visible', 'Location': 'inline label - always visible', 'Province': 'inline label - always visible', 'Latitude': 'inline label - always visible', 'Longitude': 'inline label - always visible', });
lyr_MSelenGizo_20.set('fieldLabels', {'fid': 'inline label - always visible', 'Agent Type': 'inline label - always visible', 'Agent Business Name': 'inline label - always visible', 'Physical Address': 'inline label - always visible', 'Latitude': 'inline label - always visible', 'Longitude': 'inline label - always visible', });
lyr_MSelenRenbel_21.set('fieldLabels', {'fid': 'inline label - always visible', 'NAME': 'inline label - always visible', 'Access type': 'inline label - always visible', 'Location': 'inline label - always visible', 'Province': 'inline label - always visible', 'Latitude': 'inline label - always visible', 'Longitude': 'inline label - always visible', });
lyr_MSelenMalaita_22.set('fieldLabels', {'fid': 'inline label - always visible', 'Name': 'inline label - always visible', 'Access type': 'inline label - always visible', 'Location': 'inline label - always visible', 'Province': 'inline label - always visible', 'Latitude': 'inline label - always visible', 'Longitude': 'inline label - always visible', });
lyr_MSelenMalaita_23.set('fieldLabels', {'fid': 'inline label - always visible', 'Name': 'inline label - always visible', 'Access type': 'inline label - always visible', 'Location': 'inline label - always visible', 'Province': 'inline label - always visible', 'Latitude': 'inline label - always visible', 'Longitude': 'inline label - always visible', });
lyr_MSelenNoro_24.set('fieldLabels', {'fid': 'inline label - always visible', 'Agent Type': 'inline label - always visible', 'Agent Business Name': 'inline label - always visible', 'Physical Address': 'inline label - always visible', 'Latitude': 'inline label - always visible', 'Longitude': 'inline label - always visible', });
lyr_MSelenMunda_25.set('fieldLabels', {'fid': 'inline label - always visible', 'Agent Type': 'inline label - always visible', 'Agent Business Name': 'inline label - always visible', 'Physical Address': 'inline label - always visible', 'Latitude': 'inline label - always visible', 'Longitude': 'inline label - always visible', });
lyr_MSelenHoniara_26.set('fieldLabels', {'fid': 'inline label - always visible', 'Agent Type': 'inline label - always visible', 'Agent Business Name': 'inline label - always visible', 'Physical Address': 'inline label - always visible', 'Latitude': 'inline label - always visible', 'Longitude': 'inline label - always visible', });
lyr_MSelenHoniara_26.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});