/* A카페 — 아이폰(웹) 버전 설정 (앱 소스\build-web.js 가 만든 파일 — 직접 고치지 말 것)
 * 채널·암호화 키·팀원 명단은 넣지 않는다: 초대 코드와 암호화된 팀 채널로 받는다. */
window.CAFE_CONFIG = {
  "relay": "https://ntfy.sh",
  "topic": "",
  "key": "",
  "perPerson": 10,
  "teamPin": "0000",
  "adminPin": "0000",
  "teams": [
    {
      "id": "techgroup",
      "name": "기술지원그룹",
      "chief": true
    },
    {
      "id": "support",
      "name": "기술지원팀"
    },
    {
      "id": "hitech",
      "name": "하이테크팀"
    },
    {
      "id": "construct",
      "name": "시공관리팀"
    },
    {
      "id": "guide",
      "name": "유도관리팀"
    },
    {
      "id": "coupon",
      "name": "할인권지원팀"
    }
  ],
  "webUrl": "https://cheon-jaeryong.github.io/acafe-qr/",
  "menu": [
    {
      "name": "아메리카노",
      "temp": "HOT",
      "price": 1500
    },
    {
      "name": "아메리카노",
      "temp": "ICE",
      "price": 1800
    },
    {
      "name": "라떼",
      "temp": "HOT",
      "price": 3000
    },
    {
      "name": "라떼",
      "temp": "ICE",
      "price": 3000
    },
    {
      "name": "오미자 아이스티",
      "temp": "ICE",
      "price": 3000
    },
    {
      "name": "매실 아이스티",
      "temp": "ICE",
      "price": 3000
    },
    {
      "name": "핫초코",
      "temp": "HOT",
      "price": 3300
    },
    {
      "name": "모히또",
      "temp": "ICE",
      "price": 3300
    }
  ],
  "priceFix": [
    {
      "menu": "라떼 HOT",
      "from": 1500,
      "to": 3000
    }
  ],
  "roster": "A0:jA3ubgZk44GvAkvJWyLdV5D79Gi4oF8Yo2pZoXtF3tje4q6KEnlQQxDMjqOmHETTVnH7bQs5HfRF2dRGDyFtgjtZJUeKPf8TVSptaiWDvjH7EZnjKHo0kpb9FppHiXdBXz8GbSIz5fQP7kJsXBSpiDcOMxoxQHHW9xiU2MXDAV4PGCiXyO2Js01qXjM3z0AFg4NcYmTivg8e6VhsIhTZFcIladCCbbeC+qwkn+Hc7/enKP1svI8TbjYQfRwINz2LnwURwRs9LAN1XoqnHgWd48fuFIWjtd25JYgjqkKX3bP2dHnFQiLPGojBg2uE5WPUO/sZ4S1uiF6QyC/TUGMlm4fPrnSpbkUgH9MJOLpNrD4QZkcF9lXmdKZ4d7v0WFBHHQN1NN6Z/6bR39maUsUs7MMJAf4A1pMnNqXlBo45YyWIXD9idRF0o9pctLZKfsbinpcI5keMlscQiaUWnPc16r0SBQEWMIGIQ/XHykm2hMRowt/e6jcIfpRn/VjHntuY+UrZ6Urum8VGaz/lAXH0r6mLGnSgpZ9pAIOyq+rv34iyxP1XFPPbEYS4G3IzMsYk5Wj26uhGNdbJKZajYzWoiIKuezY0ZdvuwK/kQNdbvq3u8vz1qsThcWwTOnN+ASIoFmlsR4Q/uvSQaFHp+YJOq0aydSP0QOnWdc2SCZ87hxg/Bo3tfkFmVLQw4kQHhSMfU0ZIpyJ70sEFT4qOs7GDCDY58MYNYFKbHTGiDyILd93ZWhYsxLnEw6dMQFdQtxecFL5ZbAhd2CsgJE8Z6BBOVrg="
};
