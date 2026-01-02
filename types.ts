
export interface Member {
  id: string;
  name: string;
  role: string;
  photoUrl: string;
  bio: string;
  whatsapp?: string;
}

export interface ClassStructure {
  leader: Member;
  deputy: Member;
  secretary: Member;
  treasurer: Member;
  sections: {
    title: string;
    members: Member[];
  }[];
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}
