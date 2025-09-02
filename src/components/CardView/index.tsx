import React from 'react'
import { View, Text, Button, Image} from 'react-native'
import { styles } from './style'
import Logo from '../../../assets/logo.png'
import Divider from '../Divider';
import { CAR_ASSETS_BASE_URL } from '../../constants/car';
import BuyButton from '../BuyButton';


export default function CardView(){

    const renderLogoBox = () => (
        <View style={styles.logoContainer}>
            <Image style={styles.imageLogo} source={Logo}></Image>
        </View>
    );

    const renderCarDetails = () => (
        <View style={{alignItems: 'center'}}>
            <Text style={styles.carBrand}>Lamborghini</Text>
            <Text style={styles.carName}>MODEL</Text>
        </View>
    )

    const renderCarImage = () => (
        <Image
          style={styles.image}
          source = {{
            uri: `${CAR_ASSETS_BASE_URL}1.png`,
          }}
        ></Image>
    )

    const renderPriceControls = () => (
        <View style={styles.priceLabelContainer}>
            <Button title="<" color={'#01A6B3'} onPress={() => {}}></Button>
            <Text style={styles.priceLabel}>VALOR</Text>
            <Button title=">" color={'#01A6B3'} onPress={() => {}}></Button>
        </View>
    )
    

    return (
        <View style={styles.imageContainer}>
            {renderLogoBox()}
            <Divider></Divider>
            {renderCarDetails()}
            {renderCarImage()}
            <Divider></Divider>
            <BuyButton></BuyButton>
            {renderPriceControls()}
        </View>
    )
}