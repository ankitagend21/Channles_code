import { View, Text, TouchableOpacity, Image } from 'react-native'
import React from 'react'
import styles from './styles'
import { pixelRatioLayoutSize, SIZES } from '../../../utils/theme'
import { useTranslation } from '../../../contexts/TranslationContext'
type ButtonProps = {
    goToAddNewPost: () => void,

}
const index = ({ goToAddNewPost }: ButtonProps) => {
    const { translations } = useTranslation();

    return (
        <TouchableOpacity
            activeOpacity={1}
            onPress={goToAddNewPost}
            style={[styles.buttonContainer]}>
            <Image
                source={require('../../assets/img/add_bg.png')}
                resizeMode="contain"
                style={{
                    width: pixelRatioLayoutSize(SIZES.width * 0.4),
                    height: pixelRatioLayoutSize(SIZES.width * 0.4),

                    position: 'absolute',

                    opacity: 0.9,
                }}
            />
            <Text  allowFontScaling={false}
                allowFontScaling={false}
                numberOfLines={1}
                ellipsizeMode="tail"
                style={{
                    ...styles.addButtonText,
                }}>
                {translations['post']}
            </Text>
        </TouchableOpacity>
    )
}

export default index