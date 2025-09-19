import { useState, useEffect } from "react";
import supabase from "@/supabase/client";
import { PostgrestError } from "@supabase/postgrest-js";

interface Room {
  id: string;
  room_number: number;
  residence: string;
}

export const useFetchRooms = () => {
  const [status, setStatus] = useState("idle");
  const [error, setError] = useState<PostgrestError | null>(null);

  useEffect(() => {
    const fetchRooms = async () => {
      setStatus('loading');

      try {
        const { data, error } = await supabase
          .from('rooms')
          .select('*');
        if (error) {
          setError(error);
        }
        console.log({ data });
        setStatus('success');
      } catch(error) {
        console.error('error: ', error);
        setStatus('error');
      }
    };

    fetchRooms();
  }, []);

  return { status, error };
};

export const useGetRoomByStudentId = (roomId: string) => {
  const [status, setStatus] = useState("idle");
  const [error, setError] = useState<PostgrestError | null>(null);
  const [room, setRoom] = useState<Room | null>(null);
  useEffect(() => {
  const filterRoomByStudentRoomId = async () => {
    setStatus('loading');
    
    try {
      const { data, error } = await supabase
        .from('rooms')
        .select('*')
        .eq('id', roomId);
      
      if (error) {
        setError(error);
        setStatus('error');
        return null;
      }
      
      setStatus('success');
      setRoom(data ? data[0] : null);
      return data ? data[0] : null;
      
    } catch (error) {
      console.error('error: ', error);
      setStatus('error');
      setError(error as PostgrestError);
      return null;
    }
  };
  filterRoomByStudentRoomId();
}, [roomId]);
  return { status, error, room };
};

