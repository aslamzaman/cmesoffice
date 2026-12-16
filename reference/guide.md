#Instructions

## Page layout
|-app
|--rent
|---page.js
|---layout.js

## Data table (calculation)
|ডিসেম্বর ২০২৬ [this year]|rentData.houseRent|2|rentData.houseRent*2|
|গ্যাস বিল|rentData.gasBill|1|rentData.gasBill|
|ভ্যাট (জেনারেল অপারেশন)         |rentData.goPart * (vatPercent/100)|1|rentData.goPart * (vatPercent/100)|
 -rentData.goPart * vatPercent%
|ট্যাক্স (জেনারেল অপারেশন)         |rentData.goPart * (taxPercent/100)|1|rentData.goPart * (taxPercent/100)|
 -rentData.goPart * taxPercent%


