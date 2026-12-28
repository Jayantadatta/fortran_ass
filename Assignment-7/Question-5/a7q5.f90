program a7q5
    implicit none
    integer :: i, k
    real(8) :: u(3,3), l(3,3), b(3), x(3), y(3)
    open(10, file='in7q5.txt')
    open(20, file='out7q5.txt')
    read(10,*) (u(i,:), b(i), i = 1, 3)
    l = 0
    do k = 1, 3
        l(k,k) = 1
        do i = k + 1, 3
            l(i,k) = u(i,k)/u(k,k)
            u(i,:) = u(i,:) - l(i,k)*u(k,:)
        end do
    end do
    y = 0
    do i = 1, 3
        y(i) = b(i) - sum(l(i,:)*y)
    end do
    x = 0
    do i = 3, 1, -1
        x(i) = (y(i) - sum(u(i,:)*x))/u(i,i)
    end do
    write(20,*) 'L'
    write(20,'(3f12.6)') (l(i,:), i = 1, 3)
    write(20,*) 'U'
    write(20,'(3f12.6)') (u(i,:), i = 1, 3)
    write(20,*) 'Y and X'
    write(20,'(3f12.6)') y, x
end program a7q5
